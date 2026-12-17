!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).PDFLib={})}(this,(function(t){"use strict";
/*! *****************************************************************************
    Copyright (c) Microsoft Corporation. All rights reserved.
    Licensed under the Apache License, Version 2.0 (the "License"); you may not use
    this file except in compliance with the License. You may obtain a copy of the
    License at http://www.apache.org/licenses/LICENSE-2.0

    THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
    KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
    WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
    MERCHANTABLITY OR NON-INFRINGEMENT.

    See the Apache Version 2.0 License for specific language governing permissions
    and limitations under the License.
    ***************************************************************************** */var e=function(t,n){return(e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,e){t.__proto__=e}||function(t,e){for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n])})(t,n)};function n(t,n){function r(){this.constructor=t}e(t,n),t.prototype=null===n?Object.create(n):(r.prototype=n.prototype,new r)}var r=function(){return(r=Object.assign||function(t){for(var e,n=1,r=arguments.length;n<r;n++)for(var i in e=arguments[n])Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t}).apply(this,arguments)};function i(t,e,n,r){return new(n||(n=Promise))((function(i,o){function a(t){try{l(r.next(t))}catch(t){o(t)}}function s(t){try{l(r.throw(t))}catch(t){o(t)}}function l(t){var e;t.done?i(t.value):(e=t.value,e instanceof n?e:new n((function(t){t(e)}))).then(a,s)}l((r=r.apply(t,e||[])).next())}))}function o(t,e){var n,r,i,o,a={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return o={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function s(o){return function(s){return function(o){if(n)throw new TypeError("Generator is already executing.");for(;a;)try{if(n=1,r&&(i=2&o[0]?r.return:o[0]?r.throw||((i=r.return)&&i.call(r),0):r.next)&&!(i=i.call(r,o[1])).done)return i;switch(r=0,i&&(o=[2&o[0],i.value]),o[0]){case 0:case 1:i=o;break;case 4:return a.label++,{value:o[1],done:!1};case 5:a.label++,r=o[1],o=[0];continue;case 7:o=a.ops.pop(),a.trys.pop();continue;default:if(!(i=a.trys,(i=i.length>0&&i[i.length-1])||6!==o[0]&&2!==o[0])){a=0;continue}if(3===o[0]&&(!i||o[1]>i[0]&&o[1]<i[3])){a.label=o[1];break}if(6===o[0]&&a.label<i[1]){a.label=i[1],i=o;break}if(i&&a.label<i[2]){a.label=i[2],a.ops.push(o);break}i[2]&&a.ops.pop(),a.trys.pop();continue}o=e.call(t,a)}catch(t){o=[6,t],r=0}finally{n=i=0}if(5&o[0])throw o[1];return{value:o[0]?o[1]:void 0,done:!0}}([o,s])}}}function a(){for(var t=0,e=0,n=arguments.length;e<n;e++)t+=arguments[e].length;var r=Array(t),i=0;for(e=0;e<n;e++)for(var o=arguments[e],a=0,s=o.length;a<s;a++,i++)r[i]=o[a];return r}for(var s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",l=new Uint8Array(256),h=0;h<s.length;h++)l[s.charCodeAt(h)]=h;var u,c=function(t){for(var e="",n=t.length,r=0;r<n;r+=3)e+=s[t[r]>>2],e+=s[(3&t[r])<<4|t[r+1]>>4],e+=s[(15&t[r+1])<<2|t[r+2]>>6],e+=s[63&t[r+2]];return n%3==2?e=e.substring(0,e.length-1)+"=":n%3==1&&(e=e.substring(0,e.length-2)+"=="),e},d=function(t){var e,n,r,i,o,a=.75*t.length,s=t.length,h=0;"="===t[t.length-1]&&(a--,"="===t[t.length-2]&&a--);var u=new Uint8Array(a);for(e=0;e<s;e+=4)n=l[t.charCodeAt(e)],r=l[t.charCodeAt(e+1)],i=l[t.charCodeAt(e+2)],o=l[t.charCodeAt(e+3)],u[h++]=n<<2|r>>4,u[h++]=(15&r)<<4|i>>2,u[h++]=(3&i)<<6|63&o;return u},f=/^(data)?:?([\w\/\+]+)?;?(charset=[\w-]+|base64)?.*,/i,p=function(t){var e=t.trim(),n=e.substring(0,100).match(f);if(!n)return d(e);var r=n[0],i=e.substring(r.length);return d(i)},g=function(t){return t.charCodeAt(0)},v=function(t){return t.codePointAt(0)},y=function(t,e){return x(t.toString(16),e,"0").toUpperCase()},m=function(t){return y(t,2)},b=function(t){return String.fromCharCode(t)},w=function(t){return b(parseInt(t,16))},x=function(t,e,n){for(var r="",i=0,o=e-t.length;i<o;i++)r+=n;return r+t},k=function(t,e,n){for(var r=t.length,i=0;i<r;i++)e[n++]=t.charCodeAt(i);return r},F=function(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")},S=function(t){return t.replace(/\t|\u0085|\u2028|\u2029/g,"    ").replace(/[\b\v]/g,"")},C=["\\n","\\f","\\r","\\u000B"],A=function(t){return/^[\n\f\r\u000B]$/.test(t)},T=function(t){return t.split(/[\n\f\r\u000B]/)},P=function(t){return t.replace(/[\n\f\r\u000B]/g," ")},z=function(t,e){var n,r=t.charCodeAt(e),i=e+1,o=1;return r>=55296&&r<=56319&&t.length>i&&(n=t.charCodeAt(i))>=56320&&n<=57343&&(o=2),[t.slice(e,e+o),o]},R=function(t){for(var e=[],n=0,r=t.length;n<r;){var i=z(t,n),o=i[0],a=i[1];e.push(o),n+=a}return e},O=function(t,e,n,r){for(var i=function(t){for(var e=C.join("|"),n=["$"],r=0,i=t.length;r<i;r++){var o=t[r];if(A(o))throw new TypeError("`wordBreak` must not include "+e);n.push(""===o?".":F(o))}var a=n.join("|");return new RegExp("("+e+")|((.*?)("+a+"))","gm")}(e),o=S(t).match(i),a="",s=0,l=[],h=function(){""!==a&&l.push(a),a="",s=0},u=0,c=o.length;u<c;u++){var d=o[u];if(A(d))h();else{var f=r(d);s+f>n&&h(),a+=d,s+=f}}return h(),l},D=/^D:(\d\d\d\d)(\d\d)?(\d\d)?(\d\d)?(\d\d)?(\d\d)?([+\-Z])?(\d\d)?'?(\d\d)?'?$/,B=function(t){var e=t.match(D);if(e){var n=e[1],r=e[2],i=void 0===r?"01":r,o=e[3],a=void 0===o?"01":o,s=e[4],l=void 0===s?"00":s,h=e[5],u=void 0===h?"00":h,c=e[6],d=void 0===c?"00":c,f=e[7],p=void 0===f?"Z":f,g=e[8],v=void 0===g?"00":g,y=e[9];return new Date(n+"-"+i+"-"+a+"T"+l+":"+u+":"+d+("Z"===p?"Z":""+p+v+":"+(void 0===y?"00":y)))}},N=function(t,e){for(var n,r,i=0;i<t.length;){var o=t.substring(i).match(e);if(!o)return{match:r,pos:i};r=o,i+=(null!==(n=o.index)&&void 0!==n?n:0)+o[0].length}return{match:r,pos:i}},E=function(t){return t[t.length-1]},j=function(t){if(t instanceof Uint8Array)return t;for(var e=t.length,n=new Uint8Array(e),r=0;r<e;r++)n[r]=t.charCodeAt(r);return n},M=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];for(var n=t.length,r=[],i=0;i<n;i++){var o=t[i];r[i]=o instanceof Uint8Array?o:j(o)}var a=0;for(i=0;i<n;i++)a+=t[i].length;for(var s=new Uint8Array(a),l=0,h=0;h<n;h++)for(var u=r[h],c=0,d=u.length;c<d;c++)s[l++]=u[c];return s},I=function(t){for(var e=0,n=0,r=t.length;n<r;n++)e+=t[n].length;var i=new Uint8Array(e),o=0;for(n=0,r=t.length;n<r;n++){var a=t[n];i.set(a,o),o+=a.length}return i},U=function(t){for(var e="",n=0,r=t.length;n<r;n++)e+=b(t[n]);return e},V=function(t,e){return t.id-e.id},W=function(t,e){for(var n=[],r=0,i=t.length;r<i;r++){var o=t[r],a=t[r-1];0!==r&&e(o)===e(a)||n.push(o)}return n},q=function(t){for(var e=t.length,n=0,r=Math.floor(e/2);n<r;n++){var i=n,o=e-n-1,a=t[n];t[i]=t[o],t[o]=a}return t},L=function(t){for(var e=0,n=0,r=t.length;n<r;n++)e+=t[n];return e},K=function(t,e){for(var n=new Array(e-t),r=0,i=n.length;r<i;r++)n[r]=t+r;return n},G=function(t,e){for(var n=new Array(e.length),r=0,i=e.length;r<i;r++)n[r]=t[e[r]];return n},H=function(t){return t instanceof Uint8Array||t instanceof ArrayBuffer||"string"==typeof t},_=function(t){if("string"==typeof t)return p(t);if(t instanceof ArrayBuffer)return new Uint8Array(t);if(t instanceof Uint8Array)return t;throw new TypeError("`input` must be one of `string | ArrayBuffer | Uint8Array`")},X=function(){return new Promise((function(t){setTimeout((function(){return t()}),0)}))},Z=function(t,e){void 0===e&&(e=!0);var n=[];e&&n.push(65279);for(var r=0,i=t.length;r<i;){var o=t.codePointAt(r);if(o<65536)n.push(o),r+=1;else{if(!(o<1114112))throw new Error("Invalid code point: 0x"+m(o));n.push(Q(o),$(o)),r+=2}}return new Uint16Array(n)},Y=function(t){return t>=0&&t<=65535},J=function(t){return t>=65536&&t<=1114111},Q=function(t){return Math.floor((t-65536)/1024)+55296},$=function(t){return(t-65536)%1024+56320};!function(t){t.BigEndian="BigEndian",t.LittleEndian="LittleEndian"}(u||(u={}));var tt="�".codePointAt(0),et=function(t,e){if(void 0===e&&(e=!0),t.length<=1)return String.fromCodePoint(tt);for(var n=e?ot(t):u.BigEndian,r=e?2:0,i=[];t.length-r>=2;){var o=it(t[r++],t[r++],n);if(nt(o))if(t.length-r<2)i.push(tt);else{var a=it(t[r++],t[r++],n);rt(a)?i.push(o,a):i.push(tt)}else rt(o)?(r+=2,i.push(tt)):i.push(o)}return r<t.length&&i.push(tt),String.fromCodePoint.apply(String,i)},nt=function(t){return t>=55296&&t<=56319},rt=function(t){return t>=56320&&t<=57343},it=function(t,e,n){if(n===u.LittleEndian)return e<<8|t;if(n===u.BigEndian)return t<<8|e;throw new Error("Invalid byteOrder: "+n)},ot=function(t){return at(t)?u.BigEndian:st(t)?u.LittleEndian:u.BigEndian},at=function(t){return 254===t[0]&&255===t[1]},st=function(t){return 255===t[0]&&254===t[1]},lt=function(t){return at(t)||st(t)},ht=function(t){var e,n=String(t);if(Math.abs(t)<1){if(e=parseInt(t.toString().split("e-")[1])){var r=t<0;r&&(t*=-1),t*=Math.pow(10,e-1),n="0."+new Array(e).join("0")+t.toString().substring(2),r&&(n="-"+n)}}else(e=parseInt(t.toString().split("+")[1]))>20&&(e-=20,n=(t/=Math.pow(10,e)).toString()+new Array(e+1).join("0"));return n},ut=function(t){return Math.ceil(t.toString(2).length/8)},ct=function(t){for(var e=new Uint8Array(ut(t)),n=1;n<=e.length;n++)e[n-1]=t>>8*(e.length-n);return e},dt=function(t){throw new Error(t)};function ft(t,e,n){return t(n={path:e,exports:{},require:function(t,e){return function(){throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs")}(null==e&&n.path)}},n.exports),n.exports}var pt=ft((function(t,e){var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;function r(t,e){return Object.prototype.hasOwnProperty.call(t,e)}e.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var n=e.shift();if(n){if("object"!=typeof n)throw new TypeError(n+"must be non-object");for(var i in n)r(n,i)&&(t[i]=n[i])}}return t},e.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var i={arraySet:function(t,e,n,r,i){if(e.subarray&&t.subarray)t.set(e.subarray(n,n+r),i);else for(var o=0;o<r;o++)t[i+o]=e[n+o]},flattenChunks:function(t){var e,n,r,i,o,a;for(r=0,e=0,n=t.length;e<n;e++)r+=t[e].length;for(a=new Uint8Array(r),i=0,e=0,n=t.length;e<n;e++)o=t[e],a.set(o,i),i+=o.length;return a}},o={arraySet:function(t,e,n,r,i){for(var o=0;o<r;o++)t[i+o]=e[n+o]},flattenChunks:function(t){return[].concat.apply([],t)}};e.setTyped=function(t){t?(e.Buf8=Uint8Array,e.Buf16=Uint16Array,e.Buf32=Int32Array,e.assign(e,i)):(e.Buf8=Array,e.Buf16=Array,e.Buf32=Array,e.assign(e,o))},e.setTyped(n)}));function gt(t){for(var e=t.length;--e>=0;)t[e]=0}var vt=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],yt=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],mt=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],bt=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],wt=new Array(576);gt(wt);var xt=new Array(60);gt(xt);var kt=new Array(512);gt(kt);var Ft=new Array(256);gt(Ft);var St=new Array(29);gt(St);var Ct,At,Tt,Pt=new Array(30);function zt(t,e,n,r,i){this.static_tree=t,this.extra_bits=e,this.extra_base=n,this.elems=r,this.max_length=i,this.has_stree=t&&t.length}function Rt(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function Ot(t){return t<256?kt[t]:kt[256+(t>>>7)]}function Dt(t,e){t.pending_buf[t.pending++]=255&e,t.pending_buf[t.pending++]=e>>>8&255}function Bt(t,e,n){t.bi_valid>16-n?(t.bi_buf|=e<<t.bi_valid&65535,Dt(t,t.bi_buf),t.bi_buf=e>>16-t.bi_valid,t.bi_valid+=n-16):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=n)}function Nt(t,e,n){Bt(t,n[2*e],n[2*e+1])}function Et(t,e){var n=0;do{n|=1&t,t>>>=1,n<<=1}while(--e>0);return n>>>1}function jt(t,e,n){var r,i,o=new Array(16),a=0;for(r=1;r<=15;r++)o[r]=a=a+n[r-1]<<1;for(i=0;i<=e;i++){var s=t[2*i+1];0!==s&&(t[2*i]=Et(o[s]++,s))}}function Mt(t){var e;for(e=0;e<286;e++)t.dyn_ltree[2*e]=0;for(e=0;e<30;e++)t.dyn_dtree[2*e]=0;for(e=0;e<19;e++)t.bl_tree[2*e]=0;t.dyn_ltree[512]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function It(t){t.bi_valid>8?Dt(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function Ut(t,e,n,r){var i=2*e,o=2*n;return t[i]<t[o]||t[i]===t[o]&&r[e]<=r[n]}function Vt(t,e,n){for(var r=t.heap[n],i=n<<1;i<=t.heap_len&&(i<t.heap_len&&Ut(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!Ut(e,r,t.heap[i],t.depth));)t.heap[n]=t.heap[i],n=i,i<<=1;t.heap[n]=r}function Wt(t,e,n){var r,i,o,a,s=0;if(0!==t.last_lit)do{r=t.pending_buf[t.d_buf+2*s]<<8|t.pending_buf[t.d_buf+2*s+1],i=t.pending_buf[t.l_buf+s],s++,0===r?Nt(t,i,e):(Nt(t,(o=Ft[i])+256+1,e),0!==(a=vt[o])&&Bt(t,i-=St[o],a),Nt(t,o=Ot(--r),n),0!==(a=yt[o])&&Bt(t,r-=Pt[o],a))}while(s<t.last_lit);Nt(t,256,e)}function qt(t,e){var n,r,i,o=e.dyn_tree,a=e.stat_desc.static_tree,s=e.stat_desc.has_stree,l=e.stat_desc.elems,h=-1;for(t.heap_len=0,t.heap_max=573,n=0;n<l;n++)0!==o[2*n]?(t.heap[++t.heap_len]=h=n,t.depth[n]=0):o[2*n+1]=0;for(;t.heap_len<2;)o[2*(i=t.heap[++t.heap_len]=h<2?++h:0)]=1,t.depth[i]=0,t.opt_len--,s&&(t.static_len-=a[2*i+1]);for(e.max_code=h,n=t.heap_len>>1;n>=1;n--)Vt(t,o,n);i=l;do{n=t.heap[1],t.heap[1]=t.heap[t.heap_len--],Vt(t,o,1),r=t.heap[1],t.heap[--t.heap_max]=n,t.heap[--t.heap_max]=r,o[2*i]=o[2*n]+o[2*r],t.depth[i]=(t.depth[n]>=t.depth[r]?t.depth[n]:t.depth[r])+1,o[2*n+1]=o[2*r+1]=i,t.heap[1]=i++,Vt(t,o,1)}while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],function(t,e){var n,r,i,o,a,s,l=e.dyn_tree,h=e.max_code,u=e.stat_desc.static_tree,c=e.stat_desc.has_stree,d=e.stat_desc.extra_bits,f=e.stat_desc.extra_base,p=e.stat_desc.max_length,g=0;for(o=0;o<=15;o++)t.bl_count[o]=0;for(l[2*t.heap[t.heap_max]+1]=0,n=t.heap_max+1;n<573;n++)(o=l[2*l[2*(r=t.heap[n])+1]+1]+1)>p&&(o=p,g++),l[2*r+1]=o,r>h||(t.bl_count[o]++,a=0,r>=f&&(a=d[r-f]),s=l[2*r],t.opt_len+=s*(o+a),c&&(t.static_len+=s*(u[2*r+1]+a)));if(0!==g){do{for(o=p-1;0===t.bl_count[o];)o--;t.bl_count[o]--,t.bl_count[o+1]+=2,t.bl_count[p]--,g-=2}while(g>0);for(o=p;0!==o;o--)for(r=t.bl_count[o];0!==r;)(i=t.heap[--n])>h||(l[2*i+1]!==o&&(t.opt_len+=(o-l[2*i+1])*l[2*i],l[2*i+1]=o),r--)}}(t,e),jt(o,h,t.bl_count)}function Lt(t,e,n){var r,i,o=-1,a=e[1],s=0,l=7,h=4;for(0===a&&(l=138,h=3),e[2*(n+1)+1]=65535,r=0;r<=n;r++)i=a,a=e[2*(r+1)+1],++s<l&&i===a||(s<h?t.bl_tree[2*i]+=s:0!==i?(i!==o&&t.bl_tree[2*i]++,t.bl_tree[32]++):s<=10?t.bl_tree[34]++:t.bl_tree[36]++,s=0,o=i,0===a?(l=138,h=3):i===a?(l=6,h=3):(l=7,h=4))}function Kt(t,e,n){var r,i,o=-1,a=e[1],s=0,l=7,h=4;for(0===a&&(l=138,h=3),r=0;r<=n;r++)if(i=a,a=e[2*(r+1)+1],!(++s<l&&i===a)){if(s<h)do{Nt(t,i,t.bl_tree)}while(0!=--s);else 0!==i?(i!==o&&(Nt(t,i,t.bl_tree),s--),Nt(t,16,t.bl_tree),Bt(t,s-3,2)):s<=10?(Nt(t,17,t.bl_tree),Bt(t,s-3,3)):(Nt(t,18,t.bl_tree),Bt(t,s-11,7));s=0,o=i,0===a?(l=138,h=3):i===a?(l=6,h=3):(l=7,h=4)}}gt(Pt);var Gt=!1;function Ht(t,e,n,r){Bt(t,0+(r?1:0),3),function(t,e,n,r){It(t),r&&(Dt(t,n),Dt(t,~n)),pt.arraySet(t.pending_buf,t.window,e,n,t.pending),t.pending+=n}(t,e,n,!0)}var _t={_tr_init:function(t){Gt||(!function(){var t,e,n,r,i,o=new Array(16);for(n=0,r=0;r<28;r++)for(St[r]=n,t=0;t<1<<vt[r];t++)Ft[n++]=r;for(Ft[n-1]=r,i=0,r=0;r<16;r++)for(Pt[r]=i,t=0;t<1<<yt[r];t++)kt[i++]=r;for(i>>=7;r<30;r++)for(Pt[r]=i<<7,t=0;t<1<<yt[r]-7;t++)kt[256+i++]=r;for(e=0;e<=15;e++)o[e]=0;for(t=0;t<=143;)wt[2*t+1]=8,t++,o[8]++;for(;t<=255;)wt[2*t+1]=9,t++,o[9]++;for(;t<=279;)wt[2*t+1]=7,t++,o[7]++;for(;t<=287;)wt[2*t+1]=8,t++,o[8]++;for(jt(wt,287,o),t=0;t<30;t++)xt[2*t+1]=5,xt[2*t]=Et(t,5);Ct=new zt(wt,vt,257,286,15),At=new zt(xt,yt,0,30,15),Tt=new zt(new Array(0),mt,0,19,7)}(),Gt=!0),t.l_desc=new Rt(t.dyn_ltree,Ct),t.d_desc=new Rt(t.dyn_dtree,At),t.bl_desc=new Rt(t.bl_tree,Tt),t.bi_buf=0,t.bi_valid=0,Mt(t)},_tr_stored_block:Ht,_tr_flush_block:function(t,e,n,r){var i,o,a=0;t.level>0?(2===t.strm.data_type&&(t.strm.data_type=function(t){var e,n=4093624447;for(e=0;e<=31;e++,n>>>=1)if(1&n&&0!==t.dyn_ltree[2*e])return 0;if(0!==t.dyn_ltree[18]||0!==t.dyn_ltree[20]||0!==t.dyn_ltree[26])return 1;for(e=32;e<256;e++)if(0!==t.dyn_ltree[2*e])return 1;return 0}(t)),qt(t,t.l_desc),qt(t,t.d_desc),a=function(t){var e;for(Lt(t,t.dyn_ltree,t.l_desc.max_code),Lt(t,t.dyn_dtree,t.d_desc.max_code),qt(t,t.bl_desc),e=18;e>=3&&0===t.bl_tree[2*bt[e]+1];e--);return t.opt_len+=3*(e+1)+5+5+4,e}(t),i=t.opt_len+3+7>>>3,(o=t.static_len+3+7>>>3)<=i&&(i=o)):i=o=n+5,n+4<=i&&-1!==e?Ht(t,e,n,r):4===t.strategy||o===i?(Bt(t,2+(r?1:0),3),Wt(t,wt,xt)):(Bt(t,4+(r?1:0),3),function(t,e,n,r){var i;for(Bt(t,e-257,5),Bt(t,n-1,5),Bt(t,r-4,4),i=0;i<r;i++)Bt(t,t.bl_tree[2*bt[i]+1],3);Kt(t,t.dyn_ltree,e-1),Kt(t,t.dyn_dtree,n-1)}(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),Wt(t,t.dyn_ltree,t.dyn_dtree)),Mt(t),r&&It(t)},_tr_tally:function(t,e,n){return t.pending_buf[t.d_buf+2*t.last_lit]=e>>>8&255,t.pending_buf[t.d_buf+2*t.last_lit+1]=255&e,t.pending_buf[t.l_buf+t.last_lit]=255&n,t.last_lit++,0===e?t.dyn_ltree[2*n]++:(t.matches++,e--,t.dyn_ltree[2*(Ft[n]+256+1)]++,t.dyn_dtree[2*Ot(e)]++),t.last_lit===t.lit_bufsize-1},_tr_align:function(t){Bt(t,2,3),Nt(t,256,wt),function(t){16===t.bi_valid?(Dt(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=255&t.bi_buf,t.bi_buf>>=8,t.bi_valid-=8)}(t)}};var Xt=function(t,e,n,r){for(var i=65535&t|0,o=t>>>16&65535|0,a=0;0!==n;){n-=a=n>2e3?2e3:n;do{o=o+(i=i+e[r++]|0)|0}while(--a);i%=65521,o%=65521}return i|o<<16|0};var Zt=function(){for(var t,e=[],n=0;n<256;n++){t=n;for(var r=0;r<8;r++)t=1&t?3988292384^t>>>1:t>>>1;e[n]=t}return e}();var Yt,Jt=function(t,e,n,r){var i=Zt,o=r+n;t^=-1;for(var a=r;a<o;a++)t=t>>>8^i[255&(t^e[a])];return-1^t},Qt={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"};function $t(t,e){return t.msg=Qt[e],e}function te(t){return(t<<1)-(t>4?9:0)}function ee(t){for(var e=t.length;--e>=0;)t[e]=0}function ne(t){var e=t.state,n=e.pending;n>t.avail_out&&(n=t.avail_out),0!==n&&(pt.arraySet(t.output,e.pending_buf,e.pending_out,n,t.next_out),t.next_out+=n,e.pending_out+=n,t.total_out+=n,t.avail_out-=n,e.pending-=n,0===e.pending&&(e.pending_out=0))}function re(t,e){_t._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,ne(t.strm)}function ie(t,e){t.pending_buf[t.pending++]=e}function oe(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=255&e}function ae(t,e,n,r){var i=t.avail_in;return i>r&&(i=r),0===i?0:(t.avail_in-=i,pt.arraySet(e,t.input,t.next_in,i,n),1===t.state.wrap?t.adler=Xt(t.adler,e,i,n):2===t.state.wrap&&(t.adler=Jt(t.adler,e,i,n)),t.next_in+=i,t.total_in+=i,i)}function se(t,e){var n,r,i=t.max_chain_length,o=t.strstart,a=t.prev_length,s=t.nice_match,l=t.strstart>t.w_size-262?t.strstart-(t.w_size-262):0,h=t.window,u=t.w_mask,c=t.prev,d=t.strstart+258,f=h[o+a-1],p=h[o+a];t.prev_length>=t.good_match&&(i>>=2),s>t.lookahead&&(s=t.lookahead);do{if(h[(n=e)+a]===p&&h[n+a-1]===f&&h[n]===h[o]&&h[++n]===h[o+1]){o+=2,n++;do{}while(h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&o<d);if(r=258-(d-o),o=d-258,r>a){if(t.match_start=e,a=r,r>=s)break;f=h[o+a-1],p=h[o+a]}}}while((e=c[e&u])>l&&0!=--i);return a<=t.lookahead?a:t.lookahead}function le(t){var e,n,r,i,o,a=t.w_size;do{if(i=t.window_size-t.lookahead-t.strstart,t.strstart>=a+(a-262)){pt.arraySet(t.window,t.window,a,a,0),t.match_start-=a,t.strstart-=a,t.block_start-=a,e=n=t.hash_size;do{r=t.head[--e],t.head[e]=r>=a?r-a:0}while(--n);e=n=a;do{r=t.prev[--e],t.prev[e]=r>=a?r-a:0}while(--n);i+=a}if(0===t.strm.avail_in)break;if(n=ae(t.strm,t.window,t.strstart+t.lookahead,i),t.lookahead+=n,t.lookahead+t.insert>=3)for(o=t.strstart-t.insert,t.ins_h=t.window[o],t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+3-1])&t.hash_mask,t.prev[o&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=o,o++,t.insert--,!(t.lookahead+t.insert<3)););}while(t.lookahead<262&&0!==t.strm.avail_in)}function he(t,e){for(var n,r;;){if(t.lookahead<262){if(le(t),t.lookahead<262&&0===e)return 1;if(0===t.lookahead)break}if(n=0,t.lookahead>=3&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),0!==n&&t.strstart-n<=t.w_size-262&&(t.match_length=se(t,n)),t.match_length>=3)if(r=_t._tr_tally(t,t.strstart-t.match_start,t.match_length-3),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=3){t.match_length--;do{t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart}while(0!=--t.match_length);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else r=_t._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(r&&(re(t,!1),0===t.strm.avail_out))return 1}return t.insert=t.strstart<2?t.strstart:2,4===e?(re(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(re(t,!1),0===t.strm.avail_out)?1:2}function ue(t,e){for(var n,r,i;;){if(t.lookahead<262){if(le(t),t.lookahead<262&&0===e)return 1;if(0===t.lookahead)break}if(n=0,t.lookahead>=3&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=2,0!==n&&t.prev_length<t.max_lazy_match&&t.strstart-n<=t.w_size-262&&(t.match_length=se(t,n),t.match_length<=5&&(1===t.strategy||3===t.match_length&&t.strstart-t.match_start>4096)&&(t.match_length=2)),t.prev_length>=3&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-3,r=_t._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-3),t.lookahead-=t.prev_length-1,t.prev_length-=2;do{++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart)}while(0!=--t.prev_length);if(t.match_available=0,t.match_length=2,t.strstart++,r&&(re(t,!1),0===t.strm.avail_out))return 1}else if(t.match_available){if((r=_t._tr_tally(t,0,t.window[t.strstart-1]))&&re(t,!1),t.strstart++,t.lookahead--,0===t.strm.avail_out)return 1}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(r=_t._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<2?t.strstart:2,4===e?(re(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(re(t,!1),0===t.strm.avail_out)?1:2}function ce(t,e,n,r,i){this.good_length=t,this.max_lazy=e,this.nice_length=n,this.max_chain=r,this.func=i}function de(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=8,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new pt.Buf16(1146),this.dyn_dtree=new pt.Buf16(122),this.bl_tree=new pt.Buf16(78),ee(this.dyn_ltree),ee(this.dyn_dtree),ee(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new pt.Buf16(16),this.heap=new pt.Buf16(573),ee(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new pt.Buf16(573),ee(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function fe(t){var e;return t&&t.state?(t.total_in=t.total_out=0,t.data_type=2,(e=t.state).pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?42:113,t.adler=2===e.wrap?0:1,e.last_flush=0,_t._tr_init(e),0):$t(t,-2)}function pe(t){var e,n=fe(t);return 0===n&&((e=t.state).window_size=2*e.w_size,ee(e.head),e.max_lazy_match=Yt[e.level].max_lazy,e.good_match=Yt[e.level].good_length,e.nice_match=Yt[e.level].nice_length,e.max_chain_length=Yt[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=2,e.match_available=0,e.ins_h=0),n}function ge(t,e,n,r,i,o){if(!t)return-2;var a=1;if(-1===e&&(e=6),r<0?(a=0,r=-r):r>15&&(a=2,r-=16),i<1||i>9||8!==n||r<8||r>15||e<0||e>9||o<0||o>4)return $t(t,-2);8===r&&(r=9);var s=new de;return t.state=s,s.strm=t,s.wrap=a,s.gzhead=null,s.w_bits=r,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+3-1)/3),s.window=new pt.Buf8(2*s.w_size),s.head=new pt.Buf16(s.hash_size),s.prev=new pt.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=4*s.lit_bufsize,s.pending_buf=new pt.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=o,s.method=n,pe(t)}Yt=[new ce(0,0,0,0,(function(t,e){var n=65535;for(n>t.pending_buf_size-5&&(n=t.pending_buf_size-5);;){if(t.lookahead<=1){if(le(t),0===t.lookahead&&0===e)return 1;if(0===t.lookahead)break}t.strstart+=t.lookahead,t.lookahead=0;var r=t.block_start+n;if((0===t.strstart||t.strstart>=r)&&(t.lookahead=t.strstart-r,t.strstart=r,re(t,!1),0===t.strm.avail_out))return 1;if(t.strstart-t.block_start>=t.w_size-262&&(re(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?(re(t,!0),0===t.strm.avail_out?3:4):(t.strstart>t.block_start&&(re(t,!1),t.strm.avail_out),1)})),new ce(4,4,8,4,he),new ce(4,5,16,8,he),new ce(4,6,32,32,he),new ce(4,4,16,16,ue),new ce(8,16,32,32,ue),new ce(8,16,128,128,ue),new ce(8,32,128,256,ue),new ce(32,128,258,1024,ue),new ce(32,258,258,4096,ue)];var ve={deflateInit:function(t,e){return ge(t,e,8,15,8,0)},deflateInit2:ge,deflateReset:pe,deflateResetKeep:fe,deflateSetHeader:function(t,e){return t&&t.state?2!==t.state.wrap?-2:(t.state.gzhead=e,0):-2},deflate:function(t,e){var n,r,i,o;if(!t||!t.state||e>5||e<0)return t?$t(t,-2):-2;if(r=t.state,!t.output||!t.input&&0!==t.avail_in||666===r.status&&4!==e)return $t(t,0===t.avail_out?-5:-2);if(r.strm=t,n=r.last_flush,r.last_flush=e,42===r.status)if(2===r.wrap)t.adler=0,ie(r,31),ie(r,139),ie(r,8),r.gzhead?(ie(r,(r.gzhead.text?1:0)+(r.gzhead.hcrc?2:0)+(r.gzhead.extra?4:0)+(r.gzhead.name?8:0)+(r.gzhead.comment?16:0)),ie(r,255&r.gzhead.time),ie(r,r.gzhead.time>>8&255),ie(r,r.gzhead.time>>16&255),ie(r,r.gzhead.time>>24&255),ie(r,9===r.level?2:r.strategy>=2||r.level<2?4:0),ie(r,255&r.gzhead.os),r.gzhead.extra&&r.gzhead.extra.length&&(ie(r,255&r.gzhead.extra.length),ie(r,r.gzhead.extra.length>>8&255)),r.gzhead.hcrc&&(t.adler=Jt(t.adler,r.pending_buf,r.pending,0)),r.gzindex=0,r.status=69):(ie(r,0),ie(r,0),ie(r,0),ie(r,0),ie(r,0),ie(r,9===r.level?2:r.strategy>=2||r.level<2?4:0),ie(r,3),r.status=113);else{var a=8+(r.w_bits-8<<4)<<8;a|=(r.strategy>=2||r.level<2?0:r.level<6?1:6===r.level?2:3)<<6,0!==r.strstart&&(a|=32),a+=31-a%31,r.status=113,oe(r,a),0!==r.strstart&&(oe(r,t.adler>>>16),oe(r,65535&t.adler)),t.adler=1}if(69===r.status)if(r.gzhead.extra){for(i=r.pending;r.gzindex<(65535&r.gzhead.extra.length)&&(r.pending!==r.pending_buf_size||(r.gzhead.hcrc&&r.pending>i&&(t.adler=Jt(t.adler,r.pending_buf,r.pending-i,i)),ne(t),i=r.pending,r.pending!==r.pending_buf_size));)ie(r,255&r.gzhead.extra[r.gzindex]),r.gzindex++;r.gzhead.hcrc&&r.pending>i&&(t.adler=Jt(t.adler,r.pending_buf,r.pending-i,i)),r.gzindex===r.gzhead.extra.length&&(r.gzindex=0,r.status=73)}else r.status=73;if(73===r.status)if(r.gzhead.name){i=r.pending;do{if(r.pending===r.pending_buf_size&&(r.gzhead.hcrc&&r.pending>i&&(t.adler=Jt(t.adler,r.pending_buf,r.pending-i,i)),ne(t),i=r.pending,r.pending===r.pending_buf_size)){o=1;break}o=r.gzindex<r.gzhead.name.length?255&r.gzhead.name.charCodeAt(r.gzindex++):0,ie(r,o)}while(0!==o);r.gzhead.hcrc&&r.pending>i&&(t.adler=Jt(t.adler,r.pending_buf,r.pending-i,i)),0===o&&(r.gzindex=0,r.status=91)}else r.status=91;if(91===r.status)if(r.gzhead.comment){i=r.pending;do{if(r.pending===r.pending_buf_size&&(r.gzhead.hcrc&&r.pending>i&&(t.adler=Jt(t.adler,r.pending_buf,r.pending-i,i)),ne(t),i=r.pending,r.pending===r.pending_buf_size)){o=1;break}o=r.gzindex<r.gzhead.comment.length?255&r.gzhead.comment.charCodeAt(r.gzindex++):0,ie(r,o)}while(0!==o);r.gzhead.hcrc&&r.pending>i&&(t.adler=Jt(t.adler,r.pending_buf,r.pending-i,i)),0===o&&(r.status=103)}else r.status=103;if(103===r.status&&(r.gzhead.hcrc?(r.pending+2>r.pending_buf_size&&ne(t),r.pending+2<=r.pending_buf_size&&(ie(r,255&t.adler),ie(r,t.adler>>8&255),t.adler=0,r.status=113)):r.status=113),0!==r.pending){if(ne(t),0===t.avail_out)return r.last_flush=-1,0}else if(0===t.avail_in&&te(e)<=te(n)&&4!==e)return $t(t,-5);if(666===r.status&&0!==t.avail_in)return $t(t,-5);if(0!==t.avail_in||0!==r.lookahead||0!==e&&666!==r.status){var s=2===r.strategy?function(t,e){for(var n;;){if(0===t.lookahead&&(le(t),0===t.lookahead)){if(0===e)return 1;break}if(t.match_length=0,n=_t._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,n&&(re(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?(re(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(re(t,!1),0===t.strm.avail_out)?1:2}(r,e):3===r.strategy?function(t,e){for(var n,r,i,o,a=t.window;;){if(t.lookahead<=258){if(le(t),t.lookahead<=258&&0===e)return 1;if(0===t.lookahead)break}if(t.match_length=0,t.lookahead>=3&&t.strstart>0&&(r=a[i=t.strstart-1])===a[++i]&&r===a[++i]&&r===a[++i]){o=t.strstart+258;do{}while(r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&i<o);t.match_length=258-(o-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=3?(n=_t._tr_tally(t,1,t.match_length-3),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(n=_t._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),n&&(re(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?(re(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(re(t,!1),0===t.strm.avail_out)?1:2}(r,e):Yt[r.level].func(r,e);if(3!==s&&4!==s||(r.status=666),1===s||3===s)return 0===t.avail_out&&(r.last_flush=-1),0;if(2===s&&(1===e?_t._tr_align(r):5!==e&&(_t._tr_stored_block(r,0,0,!1),3===e&&(ee(r.head),0===r.lookahead&&(r.strstart=0,r.block_start=0,r.insert=0))),ne(t),0===t.avail_out))return r.last_flush=-1,0}return 4!==e?0:r.wrap<=0?1:(2===r.wrap?(ie(r,255&t.adler),ie(r,t.adler>>8&255),ie(r,t.adler>>16&255),ie(r,t.adler>>24&255),ie(r,255&t.total_in),ie(r,t.total_in>>8&255),ie(r,t.total_in>>16&255),ie(r,t.total_in>>24&255)):(oe(r,t.adler>>>16),oe(r,65535&t.adler)),ne(t),r.wrap>0&&(r.wrap=-r.wrap),0!==r.pending?0:1)},deflateEnd:function(t){var e;return t&&t.state?42!==(e=t.state.status)&&69!==e&&73!==e&&91!==e&&103!==e&&113!==e&&666!==e?$t(t,-2):(t.state=null,113===e?$t(t,-3):0):-2},deflateSetDictionary:function(t,e){var n,r,i,o,a,s,l,h,u=e.length;if(!t||!t.state)return-2;if(2===(o=(n=t.state).wrap)||1===o&&42!==n.status||n.lookahead)return-2;for(1===o&&(t.adler=Xt(t.adler,e,u,0)),n.wrap=0,u>=n.w_size&&(0===o&&(ee(n.head),n.strstart=0,n.block_start=0,n.insert=0),h=new pt.Buf8(n.w_size),pt.arraySet(h,e,u-n.w_size,n.w_size,0),e=h,u=n.w_size),a=t.avail_in,s=t.next_in,l=t.input,t.avail_in=u,t.next_in=0,t.input=e,le(n);n.lookahead>=3;){r=n.strstart,i=n.lookahead-2;do{n.ins_h=(n.ins_h<<n.hash_shift^n.window[r+3-1])&n.hash_mask,n.prev[r&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=r,r++}while(--i);n.strstart=r,n.lookahead=2,le(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=2,n.match_available=0,t.next_in=s,t.input=l,t.avail_in=a,n.wrap=o,0},deflateInfo:"pako deflate (from Nodeca project)"},ye=!0,me=!0;try{String.fromCharCode.apply(null,[0])}catch(t){ye=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(t){me=!1}for(var be=new pt.Buf8(256),we=0;we<256;we++)be[we]=we>=252?6:we>=248?5:we>=240?4:we>=224?3:we>=192?2:1;be[254]=be[254]=1;function xe(t,e){if(e<65534&&(t.subarray&&me||!t.subarray&&ye))return String.fromCharCode.apply(null,pt.shrinkBuf(t,e));for(var n="",r=0;r<e;r++)n+=String.fromCharCode(t[r]);return n}var ke=function(t){var e,n,r,i,o,a=t.length,s=0;for(i=0;i<a;i++)55296==(64512&(n=t.charCodeAt(i)))&&i+1<a&&56320==(64512&(r=t.charCodeAt(i+1)))&&(n=65536+(n-55296<<10)+(r-56320),i++),s+=n<128?1:n<2048?2:n<65536?3:4;for(e=new pt.Buf8(s),o=0,i=0;o<s;i++)55296==(64512&(n=t.charCodeAt(i)))&&i+1<a&&56320==(64512&(r=t.charCodeAt(i+1)))&&(n=65536+(n-55296<<10)+(r-56320),i++),n<128?e[o++]=n:n<2048?(e[o++]=192|n>>>6,e[o++]=128|63&n):n<65536?(e[o++]=224|n>>>12,e[o++]=128|n>>>6&63,e[o++]=128|63&n):(e[o++]=240|n>>>18,e[o++]=128|n>>>12&63,e[o++]=128|n>>>6&63,e[o++]=128|63&n);return e},Fe=function(t){return xe(t,t.length)},Se=function(t){for(var e=new pt.Buf8(t.length),n=0,r=e.length;n<r;n++)e[n]=t.charCodeAt(n);return e},Ce=function(t,e){var n,r,i,o,a=e||t.length,s=new Array(2*a);for(r=0,n=0;n<a;)if((i=t[n++])<128)s[r++]=i;else if((o=be[i])>4)s[r++]=65533,n+=o-1;else{for(i&=2===o?31:3===o?15:7;o>1&&n<a;)i=i<<6|63&t[n++],o--;o>1?s[r++]=65533:i<65536?s[r++]=i:(i-=65536,s[r++]=55296|i>>10&1023,s[r++]=56320|1023&i)}return xe(s,r)},Ae=function(t,e){var n;for((e=e||t.length)>t.length&&(e=t.length),n=e-1;n>=0&&128==(192&t[n]);)n--;return n<0||0===n?e:n+be[t[n]]>e?n:e};var Te=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0},Pe=Object.prototype.toString;function ze(t){if(!(this instanceof ze))return new ze(t);this.options=pt.assign({level:-1,method:8,chunkSize:16384,windowBits:15,memLevel:8,strategy:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Te,this.strm.avail_out=0;var n=ve.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(0!==n)throw new Error(Qt[n]);if(e.header&&ve.deflateSetHeader(this.strm,e.header),e.dictionary){var r;if(r="string"==typeof e.dictionary?ke(e.dictionary):"[object ArrayBuffer]"===Pe.call(e.dictionary)?new Uint8Array(e.dictionary):e.dictionary,0!==(n=ve.deflateSetDictionary(this.strm,r)))throw new Error(Qt[n]);this._dict_set=!0}}function Re(t,e){var n=new ze(e);if(n.push(t,!0),n.err)throw n.msg||Qt[n.err];return n.result}ze.prototype.push=function(t,e){var n,r,i=this.strm,o=this.options.chunkSize;if(this.ended)return!1;r=e===~~e?e:!0===e?4:0,"string"==typeof t?i.input=ke(t):"[object ArrayBuffer]"===Pe.call(t)?i.input=new Uint8Array(t):i.input=t,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new pt.Buf8(o),i.next_out=0,i.avail_out=o),1!==(n=ve.deflate(i,r))&&0!==n)return this.onEnd(n),this.ended=!0,!1;0!==i.avail_out&&(0!==i.avail_in||4!==r&&2!==r)||("string"===this.options.to?this.onData(Fe(pt.shrinkBuf(i.output,i.next_out))):this.onData(pt.shrinkBuf(i.output,i.next_out)))}while((i.avail_in>0||0===i.avail_out)&&1!==n);return 4===r?(n=ve.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,0===n):2!==r||(this.onEnd(0),i.avail_out=0,!0)},ze.prototype.onData=function(t){this.chunks.push(t)},ze.prototype.onEnd=function(t){0===t&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=pt.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var Oe={Deflate:ze,deflate:Re,deflateRaw:function(t,e){return(e=e||{}).raw=!0,Re(t,e)},gzip:function(t,e){return(e=e||{}).gzip=!0,Re(t,e)}},De=function(t,e){var n,r,i,o,a,s,l,h,u,c,d,f,p,g,v,y,m,b,w,x,k,F,S,C,A;n=t.state,r=t.next_in,C=t.input,i=r+(t.avail_in-5),o=t.next_out,A=t.output,a=o-(e-t.avail_out),s=o+(t.avail_out-257),l=n.dmax,h=n.wsize,u=n.whave,c=n.wnext,d=n.window,f=n.hold,p=n.bits,g=n.lencode,v=n.distcode,y=(1<<n.lenbits)-1,m=(1<<n.distbits)-1;t:do{p<15&&(f+=C[r++]<<p,p+=8,f+=C[r++]<<p,p+=8),b=g[f&y];e:for(;;){if(f>>>=w=b>>>24,p-=w,0===(w=b>>>16&255))A[o++]=65535&b;else{if(!(16&w)){if(0==(64&w)){b=g[(65535&b)+(f&(1<<w)-1)];continue e}if(32&w){n.mode=12;break t}t.msg="invalid literal/length code",n.mode=30;break t}x=65535&b,(w&=15)&&(p<w&&(f+=C[r++]<<p,p+=8),x+=f&(1<<w)-1,f>>>=w,p-=w),p<15&&(f+=C[r++]<<p,p+=8,f+=C[r++]<<p,p+=8),b=v[f&m];n:for(;;){if(f>>>=w=b>>>24,p-=w,!(16&(w=b>>>16&255))){if(0==(64&w)){b=v[(65535&b)+(f&(1<<w)-1)];continue n}t.msg="invalid distance code",n.mode=30;break t}if(k=65535&b,p<(w&=15)&&(f+=C[r++]<<p,(p+=8)<w&&(f+=C[r++]<<p,p+=8)),(k+=f&(1<<w)-1)>l){t.msg="invalid distance too far back",n.mode=30;break t}if(f>>>=w,p-=w,k>(w=o-a)){if((w=k-w)>u&&n.sane){t.msg="invalid distance too far back",n.mode=30;break t}if(F=0,S=d,0===c){if(F+=h-w,w<x){x-=w;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}}else if(c<w){if(F+=h+c-w,(w-=c)<x){x-=w;do{A[o++]=d[F++]}while(--w);if(F=0,c<x){x-=w=c;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}}}else if(F+=c-w,w<x){x-=w;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}for(;x>2;)A[o++]=S[F++],A[o++]=S[F++],A[o++]=S[F++],x-=3;x&&(A[o++]=S[F++],x>1&&(A[o++]=S[F++]))}else{F=o-k;do{A[o++]=A[F++],A[o++]=A[F++],A[o++]=A[F++],x-=3}while(x>2);x&&(A[o++]=A[F++],x>1&&(A[o++]=A[F++]))}break}}break}}while(r<i&&o<s);r-=x=p>>3,f&=(1<<(p-=x<<3))-1,t.next_in=r,t.next_out=o,t.avail_in=r<i?i-r+5:5-(r-i),t.avail_out=o<s?s-o+257:257-(o-s),n.hold=f,n.bits=p},Be=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],Ne=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Ee=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],je=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64],Me=function(t,e,n,r,i,o,a,s){var l,h,u,c,d,f,p,g,v,y=s.bits,m=0,b=0,w=0,x=0,k=0,F=0,S=0,C=0,A=0,T=0,P=null,z=0,R=new pt.Buf16(16),O=new pt.Buf16(16),D=null,B=0;for(m=0;m<=15;m++)R[m]=0;for(b=0;b<r;b++)R[e[n+b]]++;for(k=y,x=15;x>=1&&0===R[x];x--);if(k>x&&(k=x),0===x)return i[o++]=20971520,i[o++]=20971520,s.bits=1,0;for(w=1;w<x&&0===R[w];w++);for(k<w&&(k=w),C=1,m=1;m<=15;m++)if(C<<=1,(C-=R[m])<0)return-1;if(C>0&&(0===t||1!==x))return-1;for(O[1]=0,m=1;m<15;m++)O[m+1]=O[m]+R[m];for(b=0;b<r;b++)0!==e[n+b]&&(a[O[e[n+b]]++]=b);if(0===t?(P=D=a,f=19):1===t?(P=Be,z-=257,D=Ne,B-=257,f=256):(P=Ee,D=je,f=-1),T=0,b=0,m=w,d=o,F=k,S=0,u=-1,c=(A=1<<k)-1,1===t&&A>852||2===t&&A>592)return 1;for(;;){p=m-S,a[b]<f?(g=0,v=a[b]):a[b]>f?(g=D[B+a[b]],v=P[z+a[b]]):(g=96,v=0),l=1<<m-S,w=h=1<<F;do{i[d+(T>>S)+(h-=l)]=p<<24|g<<16|v|0}while(0!==h);for(l=1<<m-1;T&l;)l>>=1;if(0!==l?(T&=l-1,T+=l):T=0,b++,0==--R[m]){if(m===x)break;m=e[n+a[b]]}if(m>k&&(T&c)!==u){for(0===S&&(S=k),d+=w,C=1<<(F=m-S);F+S<x&&!((C-=R[F+S])<=0);)F++,C<<=1;if(A+=1<<F,1===t&&A>852||2===t&&A>592)return 1;i[u=T&c]=k<<24|F<<16|d-o|0}}return 0!==T&&(i[d+T]=m-S<<24|64<<16|0),s.bits=k,0};function Ie(t){return(t>>>24&255)+(t>>>8&65280)+((65280&t)<<8)+((255&t)<<24)}function Ue(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new pt.Buf16(320),this.work=new pt.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function Ve(t){var e;return t&&t.state?(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=1&e.wrap),e.mode=1,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new pt.Buf32(852),e.distcode=e.distdyn=new pt.Buf32(592),e.sane=1,e.back=-1,0):-2}function We(t){var e;return t&&t.state?((e=t.state).wsize=0,e.whave=0,e.wnext=0,Ve(t)):-2}function qe(t,e){var n,r;return t&&t.state?(r=t.state,e<0?(n=0,e=-e):(n=1+(e>>4),e<48&&(e&=15)),e&&(e<8||e>15)?-2:(null!==r.window&&r.wbits!==e&&(r.window=null),r.wrap=n,r.wbits=e,We(t))):-2}function Le(t,e){var n,r;return t?(r=new Ue,t.state=r,r.window=null,0!==(n=qe(t,e))&&(t.state=null),n):-2}var Ke,Ge,He=!0;function _e(t){if(He){var e;for(Ke=new pt.Buf32(512),Ge=new pt.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(Me(1,t.lens,0,288,Ke,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;Me(2,t.lens,0,32,Ge,0,t.work,{bits:5}),He=!1}t.lencode=Ke,t.lenbits=9,t.distcode=Ge,t.distbits=5}function Xe(t,e,n,r){var i,o=t.state;return null===o.window&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new pt.Buf8(o.wsize)),r>=o.wsize?(pt.arraySet(o.window,e,n-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):((i=o.wsize-o.wnext)>r&&(i=r),pt.arraySet(o.window,e,n-r,i,o.wnext),(r-=i)?(pt.arraySet(o.window,e,n-r,r,0),o.wnext=r,o.whave=o.wsize):(o.wnext+=i,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=i))),0}var Ze={inflateReset:We,inflateReset2:qe,inflateResetKeep:Ve,inflateInit:function(t){return Le(t,15)},inflateInit2:Le,inflate:function(t,e){var n,r,i,o,a,s,l,h,u,c,d,f,p,g,v,y,m,b,w,x,k,F,S,C,A=0,T=new pt.Buf8(4),P=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&0!==t.avail_in)return-2;12===(n=t.state).mode&&(n.mode=13),a=t.next_out,i=t.output,l=t.avail_out,o=t.next_in,r=t.input,s=t.avail_in,h=n.hold,u=n.bits,c=s,d=l,F=0;t:for(;;)switch(n.mode){case 1:if(0===n.wrap){n.mode=13;break}for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(2&n.wrap&&35615===h){n.check=0,T[0]=255&h,T[1]=h>>>8&255,n.check=Jt(n.check,T,2,0),h=0,u=0,n.mode=2;break}if(n.flags=0,n.head&&(n.head.done=!1),!(1&n.wrap)||(((255&h)<<8)+(h>>8))%31){t.msg="incorrect header check",n.mode=30;break}if(8!=(15&h)){t.msg="unknown compression method",n.mode=30;break}if(u-=4,k=8+(15&(h>>>=4)),0===n.wbits)n.wbits=k;else if(k>n.wbits){t.msg="invalid window size",n.mode=30;break}n.dmax=1<<k,t.adler=n.check=1,n.mode=512&h?10:12,h=0,u=0;break;case 2:for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(n.flags=h,8!=(255&n.flags)){t.msg="unknown compression method",n.mode=30;break}if(57344&n.flags){t.msg="unknown header flags set",n.mode=30;break}n.head&&(n.head.text=h>>8&1),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=Jt(n.check,T,2,0)),h=0,u=0,n.mode=3;case 3:for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.head&&(n.head.time=h),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,T[2]=h>>>16&255,T[3]=h>>>24&255,n.check=Jt(n.check,T,4,0)),h=0,u=0,n.mode=4;case 4:for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.head&&(n.head.xflags=255&h,n.head.os=h>>8),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=Jt(n.check,T,2,0)),h=0,u=0,n.mode=5;case 5:if(1024&n.flags){for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.length=h,n.head&&(n.head.extra_len=h),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=Jt(n.check,T,2,0)),h=0,u=0}else n.head&&(n.head.extra=null);n.mode=6;case 6:if(1024&n.flags&&((f=n.length)>s&&(f=s),f&&(n.head&&(k=n.head.extra_len-n.length,n.head.extra||(n.head.extra=new Array(n.head.extra_len)),pt.arraySet(n.head.extra,r,o,f,k)),512&n.flags&&(n.check=Jt(n.check,r,f,o)),s-=f,o+=f,n.length-=f),n.length))break t;n.length=0,n.mode=7;case 7:if(2048&n.flags){if(0===s)break t;f=0;do{k=r[o+f++],n.head&&k&&n.length<65536&&(n.head.name+=String.fromCharCode(k))}while(k&&f<s);if(512&n.flags&&(n.check=Jt(n.check,r,f,o)),s-=f,o+=f,k)break t}else n.head&&(n.head.name=null);n.length=0,n.mode=8;case 8:if(4096&n.flags){if(0===s)break t;f=0;do{k=r[o+f++],n.head&&k&&n.length<65536&&(n.head.comment+=String.fromCharCode(k))}while(k&&f<s);if(512&n.flags&&(n.check=Jt(n.check,r,f,o)),s-=f,o+=f,k)break t}else n.head&&(n.head.comment=null);n.mode=9;case 9:if(512&n.flags){for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h!==(65535&n.check)){t.msg="header crc mismatch",n.mode=30;break}h=0,u=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),t.adler=n.check=0,n.mode=12;break;case 10:for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}t.adler=n.check=Ie(h),h=0,u=0,n.mode=11;case 11:if(0===n.havedict)return t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,2;t.adler=n.check=1,n.mode=12;case 12:if(5===e||6===e)break t;case 13:if(n.last){h>>>=7&u,u-=7&u,n.mode=27;break}for(;u<3;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}switch(n.last=1&h,u-=1,3&(h>>>=1)){case 0:n.mode=14;break;case 1:if(_e(n),n.mode=20,6===e){h>>>=2,u-=2;break t}break;case 2:n.mode=17;break;case 3:t.msg="invalid block type",n.mode=30}h>>>=2,u-=2;break;case 14:for(h>>>=7&u,u-=7&u;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if((65535&h)!=(h>>>16^65535)){t.msg="invalid stored block lengths",n.mode=30;break}if(n.length=65535&h,h=0,u=0,n.mode=15,6===e)break t;case 15:n.mode=16;case 16:if(f=n.length){if(f>s&&(f=s),f>l&&(f=l),0===f)break t;pt.arraySet(i,r,o,f,a),s-=f,o+=f,l-=f,a+=f,n.length-=f;break}n.mode=12;break;case 17:for(;u<14;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(n.nlen=257+(31&h),h>>>=5,u-=5,n.ndist=1+(31&h),h>>>=5,u-=5,n.ncode=4+(15&h),h>>>=4,u-=4,n.nlen>286||n.ndist>30){t.msg="too many length or distance symbols",n.mode=30;break}n.have=0,n.mode=18;case 18:for(;n.have<n.ncode;){for(;u<3;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.lens[P[n.have++]]=7&h,h>>>=3,u-=3}for(;n.have<19;)n.lens[P[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,S={bits:n.lenbits},F=Me(0,n.lens,0,19,n.lencode,0,n.work,S),n.lenbits=S.bits,F){t.msg="invalid code lengths set",n.mode=30;break}n.have=0,n.mode=19;case 19:for(;n.have<n.nlen+n.ndist;){for(;y=(A=n.lencode[h&(1<<n.lenbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(m<16)h>>>=v,u-=v,n.lens[n.have++]=m;else{if(16===m){for(C=v+2;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h>>>=v,u-=v,0===n.have){t.msg="invalid bit length repeat",n.mode=30;break}k=n.lens[n.have-1],f=3+(3&h),h>>>=2,u-=2}else if(17===m){for(C=v+3;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}u-=v,k=0,f=3+(7&(h>>>=v)),h>>>=3,u-=3}else{for(C=v+7;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}u-=v,k=0,f=11+(127&(h>>>=v)),h>>>=7,u-=7}if(n.have+f>n.nlen+n.ndist){t.msg="invalid bit length repeat",n.mode=30;break}for(;f--;)n.lens[n.have++]=k}}if(30===n.mode)break;if(0===n.lens[256]){t.msg="invalid code -- missing end-of-block",n.mode=30;break}if(n.lenbits=9,S={bits:n.lenbits},F=Me(1,n.lens,0,n.nlen,n.lencode,0,n.work,S),n.lenbits=S.bits,F){t.msg="invalid literal/lengths set",n.mode=30;break}if(n.distbits=6,n.distcode=n.distdyn,S={bits:n.distbits},F=Me(2,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,S),n.distbits=S.bits,F){t.msg="invalid distances set",n.mode=30;break}if(n.mode=20,6===e)break t;case 20:n.mode=21;case 21:if(s>=6&&l>=258){t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,De(t,d),a=t.next_out,i=t.output,l=t.avail_out,o=t.next_in,r=t.input,s=t.avail_in,h=n.hold,u=n.bits,12===n.mode&&(n.back=-1);break}for(n.back=0;y=(A=n.lencode[h&(1<<n.lenbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(y&&0==(240&y)){for(b=v,w=y,x=m;y=(A=n.lencode[x+((h&(1<<b+w)-1)>>b)])>>>16&255,m=65535&A,!(b+(v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}h>>>=b,u-=b,n.back+=b}if(h>>>=v,u-=v,n.back+=v,n.length=m,0===y){n.mode=26;break}if(32&y){n.back=-1,n.mode=12;break}if(64&y){t.msg="invalid literal/length code",n.mode=30;break}n.extra=15&y,n.mode=22;case 22:if(n.extra){for(C=n.extra;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.length+=h&(1<<n.extra)-1,h>>>=n.extra,u-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=23;case 23:for(;y=(A=n.distcode[h&(1<<n.distbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(0==(240&y)){for(b=v,w=y,x=m;y=(A=n.distcode[x+((h&(1<<b+w)-1)>>b)])>>>16&255,m=65535&A,!(b+(v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}h>>>=b,u-=b,n.back+=b}if(h>>>=v,u-=v,n.back+=v,64&y){t.msg="invalid distance code",n.mode=30;break}n.offset=m,n.extra=15&y,n.mode=24;case 24:if(n.extra){for(C=n.extra;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.offset+=h&(1<<n.extra)-1,h>>>=n.extra,u-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){t.msg="invalid distance too far back",n.mode=30;break}n.mode=25;case 25:if(0===l)break t;if(f=d-l,n.offset>f){if((f=n.offset-f)>n.whave&&n.sane){t.msg="invalid distance too far back",n.mode=30;break}f>n.wnext?(f-=n.wnext,p=n.wsize-f):p=n.wnext-f,f>n.length&&(f=n.length),g=n.window}else g=i,p=a-n.offset,f=n.length;f>l&&(f=l),l-=f,n.length-=f;do{i[a++]=g[p++]}while(--f);0===n.length&&(n.mode=21);break;case 26:if(0===l)break t;i[a++]=n.length,l--,n.mode=21;break;case 27:if(n.wrap){for(;u<32;){if(0===s)break t;s--,h|=r[o++]<<u,u+=8}if(d-=l,t.total_out+=d,n.total+=d,d&&(t.adler=n.check=n.flags?Jt(n.check,i,d,a-d):Xt(n.check,i,d,a-d)),d=l,(n.flags?h:Ie(h))!==n.check){t.msg="incorrect data check",n.mode=30;break}h=0,u=0}n.mode=28;case 28:if(n.wrap&&n.flags){for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h!==(4294967295&n.total)){t.msg="incorrect length check",n.mode=30;break}h=0,u=0}n.mode=29;case 29:F=1;break t;case 30:F=-3;break t;case 31:return-4;case 32:default:return-2}return t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,(n.wsize||d!==t.avail_out&&n.mode<30&&(n.mode<27||4!==e))&&Xe(t,t.output,t.next_out,d-t.avail_out),c-=t.avail_in,d-=t.avail_out,t.total_in+=c,t.total_out+=d,n.total+=d,n.wrap&&d&&(t.adler=n.check=n.flags?Jt(n.check,i,d,t.next_out-d):Xt(n.check,i,d,t.next_out-d)),t.data_type=n.bits+(n.last?64:0)+(12===n.mode?128:0)+(20===n.mode||15===n.mode?256:0),(0===c&&0===d||4===e)&&0===F&&(F=-5),F},inflateEnd:function(t){if(!t||!t.state)return-2;var e=t.state;return e.window&&(e.window=null),t.state=null,0},inflateGetHeader:function(t,e){var n;return t&&t.state?0==(2&(n=t.state).wrap)?-2:(n.head=e,e.done=!1,0):-2},inflateSetDictionary:function(t,e){var n,r=e.length;return t&&t.state?0!==(n=t.state).wrap&&11!==n.mode?-2:11===n.mode&&Xt(1,e,r,0)!==n.check?-3:Xe(t,e,r,r)?(n.mode=31,-4):(n.havedict=1,0):-2},inflateInfo:"pako inflate (from Nodeca project)"},Ye={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8};var Je=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1},Qe=Object.prototype.toString;function $e(t){if(!(this instanceof $e))return new $e(t);this.options=pt.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,0===e.windowBits&&(e.windowBits=-15)),!(e.windowBits>=0&&e.windowBits<16)||t&&t.windowBits||(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&0==(15&e.windowBits)&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Te,this.strm.avail_out=0;var n=Ze.inflateInit2(this.strm,e.windowBits);if(n!==Ye.Z_OK)throw new Error(Qt[n]);if(this.header=new Je,Ze.inflateGetHeader(this.strm,this.header),e.dictionary&&("string"==typeof e.dictionary?e.dictionary=ke(e.dictionary):"[object ArrayBuffer]"===Qe.call(e.dictionary)&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(n=Ze.inflateSetDictionary(this.strm,e.dictionary))!==Ye.Z_OK))throw new Error(Qt[n])}function tn(t,e){var n=new $e(e);if(n.push(t,!0),n.err)throw n.msg||Qt[n.err];return n.result}$e.prototype.push=function(t,e){var n,r,i,o,a,s=this.strm,l=this.options.chunkSize,h=this.options.dictionary,u=!1;if(this.ended)return!1;r=e===~~e?e:!0===e?Ye.Z_FINISH:Ye.Z_NO_FLUSH,"string"==typeof t?s.input=Se(t):"[object ArrayBuffer]"===Qe.call(t)?s.input=new Uint8Array(t):s.input=t,s.next_in=0,s.avail_in=s.input.length;do{if(0===s.avail_out&&(s.output=new pt.Buf8(l),s.next_out=0,s.avail_out=l),(n=Ze.inflate(s,Ye.Z_NO_FLUSH))===Ye.Z_NEED_DICT&&h&&(n=Ze.inflateSetDictionary(this.strm,h)),n===Ye.Z_BUF_ERROR&&!0===u&&(n=Ye.Z_OK,u=!1),n!==Ye.Z_STREAM_END&&n!==Ye.Z_OK)return this.onEnd(n),this.ended=!0,!1;s.next_out&&(0!==s.avail_out&&n!==Ye.Z_STREAM_END&&(0!==s.avail_in||r!==Ye.Z_FINISH&&r!==Ye.Z_SYNC_FLUSH)||("string"===this.options.to?(i=Ae(s.output,s.next_out),o=s.next_out-i,a=Ce(s.output,i),s.next_out=o,s.avail_out=l-o,o&&pt.arraySet(s.output,s.output,i,o,0),this.onData(a)):this.onData(pt.shrinkBuf(s.output,s.next_out)))),0===s.avail_in&&0===s.avail_out&&(u=!0)}while((s.avail_in>0||0===s.avail_out)&&n!==Ye.Z_STREAM_END);return n===Ye.Z_STREAM_END&&(r=Ye.Z_FINISH),r===Ye.Z_FINISH?(n=Ze.inflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===Ye.Z_OK):r!==Ye.Z_SYNC_FLUSH||(this.onEnd(Ye.Z_OK),s.avail_out=0,!0)},$e.prototype.onData=function(t){this.chunks.push(t)},$e.prototype.onEnd=function(t){t===Ye.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=pt.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var en={Inflate:$e,inflate:tn,inflateRaw:function(t,e){return(e=e||{}).raw=!0,tn(t,e)},ungzip:tn},nn={};(0,pt.assign)(nn,Oe,en,Ye);for(var rn=nn,on="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",an=new Uint8Array(256),sn=0;sn<on.length;sn++)an[on.charCodeAt(sn)]=sn;var ln,hn=function(t){return function(t){for(var e="",n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return e}(rn.inflate(function(t){var e,n,r,i,o,a=.75*t.length,s=t.length,l=0;"="===t[t.length-1]&&(a--,"="===t[t.length-2]&&a--);var h=new Uint8Array(a);for(e=0;e<s;e+=4)n=an[t.charCodeAt(e)],r=an[t.charCodeAt(e+1)],i=an[t.charCodeAt(e+2)],o=an[t.charCodeAt(e+3)],h[l++]=n<<2|r>>4,h[l++]=(15&r)<<4|i>>2,h[l++]=(3&i)<<6|63&o;return h}(t)))},un={Courier:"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","Courier-Bold":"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","Courier-Oblique":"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","Courier-BoldOblique":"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",Helvetica:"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","Helvetica-Bold":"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","Helvetica-Oblique":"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","Helvetica-BoldOblique":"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","Times-Roman":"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","Times-Bold":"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","Times-Italic":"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","Times-BoldItalic":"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",Symbol:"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",ZapfDingbats:"eJxtmNtu20YQhl+F4FULyMGeD7pz3AY1ChtG7NpFA18w1NomIlECSRcxgrx7SVk7+wOdG8H5OJydf2Z2d5gf9cV+t0v9VK/r+6vXsXlOlbHe28paq229qj/t++m62aXZ4J/m8PRb1z9/baZxefK63Z6eXN5dVMvTCh83u277xr/6kLrnl2XNq7TpXnczuZyabdee98/b2VzM/x4/dd/T5qab2pd6PQ2vaVVfvDRD005puE3Lu7eH1HbN9hTjx4/77/X6y5lcnUmjVzHIVVDicVX/1W/SsO36dLMfu6nb9/X6TAoBD+5euvZbn8axXtuZ36dhPJrVQqgPQoh5hev91LWLkIv94W1Ygq9+aX+tZAx2tfz64284/sblN/rqfLP/mqrbt3FKu7G67Nv9cNgPzZQ2H6rz7bb6vLgZq89pTMO/M/xfEqturJpqSM/d7GJIm2oamk3aNcO3av80O5xh3yyKmm1193ZIT02bqovTKjP+MAf++7zsZvZ3276kYyWWXB0z99S18/PbafPHQ71W4fjn/fxnFO+ZvkrT0LVzTr78qB/+nk38bHM9exgP8zr1z9U7jt6840YW5uSJKcZOCaBBnKgm5mU8MVNYyMwWFvO7Ukagkmgg6sDWQ5yFFqjzUrLEaQ3BEmiwNsMSaZS0vgWfOkPHWQowNeTUc0kumnxZvsgPxlGai6VTGUqAVCTQ6QkWnc77DKEiLktSUBJKqHIQZ86d8gCpHYoiEzMsb1ubYy8vW50DChB5ZhGqrijD0EqUIeiaEHIfCg5Kpuu0ApiToaGPSY0uaQsyr65L2oKi1yFt1PLaQ3lzfXTgXodGoJYzglndSLDMPg1sTPJpQJHJigw0QrGERqD9YhyTOgONQDUyuF1zaxuokc/BW2ztXCMrGZ9WMW1oQZHIXWNBkSCfRZEL5BMUiZw6CzVSFCfUSGZFNjIldoKDkonTKQiJIGzWmFd3BizJJ9SINoLDriOfUCOZS+zg+KGD1qGiLNMLxtJD1/ns00ON6EzyUCM6vbxhoBKaqbG3DFQCNiL1iHccBPV0DHhQH/JW8EW90dkyFKGywCJU0WkVSvSGeiSUODWFFD0HYdPQVoiRgfPMA+/nnRgiAyNYSjpWNQcNSMrtFCUH4ZIRpSCWocFCSuhCEY6hoUClc0WC52BJlCYYLQdhN+hygRRRlo5BKRRLS6oihSqh+ZzzRGG1Mo4Iz1LoP0qsxDGFzk0JE42ji0jCPejomJKCuwil4m5CiRMEUMVSzVLDUstSx1Juc0oVWMpqY295qVltmtWmWW2a1aZZbZrVplltmtWmWW2G1WZYbYbVZlhthtVmWG2G1WZYbYbVZlhtltVmWW2W1WZZbZbVZlltltVmWW2W1QYjQCh7E2aAQHeGhCFgPoNoy8KNb2wxBhmGKBxoUZXlLGsLI6AsftEDHV0wIURVbANLcTKlGGBIKPOAxCmhePCKUwFzAmpDFRQvjA9R06Hq8TONvshgKDCuRAZTXigUxjxNFfKRo3CLhnIJBMFRvMZpqpNBMlQJzGT5WFQMVQI/AikPMIhEU1aDjqJvQwmjSHB05cC9jbYwc5UtAHNLhDw41ha+lEqF4JaH3gmB61SYcqInxTDmQK8v08vjqv4zDf1N0w3Lf4A8/vwPpfK11w=="};!function(t){t.Courier="Courier",t.CourierBold="Courier-Bold",t.CourierOblique="Courier-Oblique",t.CourierBoldOblique="Courier-BoldOblique",t.Helvetica="Helvetica",t.HelveticaBold="Helvetica-Bold",t.HelveticaOblique="Helvetica-Oblique",t.HelveticaBoldOblique="Helvetica-BoldOblique",t.TimesRoman="Times-Roman",t.TimesRomanBold="Times-Bold",t.TimesRomanItalic="Times-Italic",t.TimesRomanBoldItalic="Times-BoldItalic",t.Symbol="Symbol",t.ZapfDingbats="ZapfDingbats"}(ln||(ln={}));for(var cn={},dn=function(){function t(){var t=this;this.getWidthOfGlyph=function(e){return t.CharWidths[e]},this.getXAxisKerningForPair=function(e,n){return(t.KernPairXAmounts[e]||{})[n]}}return t.load=function(e){var n=cn[e];if(n)return n;var r=hn(un[e]),i=Object.assign(new t,JSON.parse(r));return i.CharWidths=i.CharMetrics.reduce((function(t,e){return t[e.N]=e.WX,t}),{}),i.KernPairXAmounts=i.KernPairs.reduce((function(t,e){var n=e[0],r=e[1],i=e[2];return t[n]||(t[n]={}),t[n][r]=i,t}),{}),cn[e]=i,i},t}(),fn=hn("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"),pn=JSON.parse(fn),gn=function(t,e){var n=this;this.canEncodeUnicodeCodePoint=function(t){return t in n.unicodeMappings},this.encodeUnicodeCodePoint=function(t){var e=n.unicodeMappings[t];if(!e){var r=String.fromCharCode(t),i="0x"+function(t,e,n){for(var r="",i=0,o=e-t.length;i<o;i++)r+=n;return r+t}(t.toString(16),4,"0"),o=n.name+' cannot encode "'+r+'" ('+i+")";throw new Error(o)}return{code:e[0],name:e[1]}},this.name=t,this.supportedCodePoints=Object.keys(e).map(Number).sort((function(t,e){return t-e})),this.unicodeMappings=e},vn={Symbol:new gn("Symbol",pn.symbol),ZapfDingbats:new gn("ZapfDingbats",pn.zapfdingbats),WinAnsi:new gn("WinAnsi",pn.win1252)},yn=function(t){return Object.keys(t).map((function(e){return t[e]}))},mn=yn(ln),bn=function(t){return mn.includes(t)},wn=function(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height},xn=function(t){return"`"+t+"`"},kn=function(t){return"'"+t+"'"},Fn=function(t){var e=typeof t;return"string"===e?kn(t):"undefined"===e?xn(t):t},Sn=function(t,e,n){for(var r=new Array(n.length),i=0,o=n.length;i<o;i++){var a=n[i];r[i]=Fn(a)}var s=r.join(" or ");return xn(e)+" must be one of "+s+", but was actually "+Fn(t)},Cn=function(t,e,n){Array.isArray(n)||(n=yn(n));for(var r=0,i=n.length;r<i;r++)if(t===n[r])return;throw new TypeError(Sn(t,e,n))},An=function(t,e,n){Array.isArray(n)||(n=yn(n)),Cn(t,e,n.concat(void 0))},Tn=function(t,e,n){Array.isArray(n)||(n=yn(n));for(var r=0,i=t.length;r<i;r++)Cn(t[r],e,n)},Pn=function(t){return null===t?"null":void 0===t?"undefined":"string"==typeof t?"string":isNaN(t)?"NaN":"number"==typeof t?"number":"boolean"==typeof t?"boolean":"symbol"==typeof t?"symbol":"bigint"==typeof t?"bigint":t.constructor&&t.constructor.name?t.constructor.name:t.name?t.name:t.constructor?String(t.constructor):String(t)},zn=function(t,e){return"null"===e?null===t:"undefined"===e?void 0===t:"string"===e?"string"==typeof t:"number"===e?"number"==typeof t&&!isNaN(t):"boolean"===e?"boolean"==typeof t:"symbol"===e?"symbol"==typeof t:"bigint"===e?"bigint"==typeof t:e===Date?t instanceof Date:e===Array?t instanceof Array:e===Uint8Array?t instanceof Uint8Array:e===ArrayBuffer?t instanceof ArrayBuffer:e===Function?t instanceof Function:t instanceof e[0]},Rn=function(t,e,n){for(var r=new Array(n.length),i=0,o=n.length;i<o;i++){var a=n[i];"null"===a&&(r[i]=xn("null")),"undefined"===a&&(r[i]=xn("undefined")),"string"===a?r[i]=xn("string"):"number"===a?r[i]=xn("number"):"boolean"===a?r[i]=xn("boolean"):"symbol"===a?r[i]=xn("symbol"):"bigint"===a?r[i]=xn("bigint"):a===Array?r[i]=xn("Array"):a===Uint8Array?r[i]=xn("Uint8Array"):a===ArrayBuffer?r[i]=xn("ArrayBuffer"):r[i]=xn(a[1])}var s=r.join(" or ");return xn(e)+" must be of type "+s+", but was actually of type "+xn(Pn(t))},On=function(t,e,n){for(var r=0,i=n.length;r<i;r++)if(zn(t,n[r]))return;throw new TypeError(Rn(t,e,n))},Dn=function(t,e,n){On(t,e,n.concat("undefined"))},Bn=function(t,e,n){for(var r=0,i=t.length;r<i;r++)On(t[r],e,n)},Nn=function(t,e,n,r){if(On(t,e,["number"]),On(n,"min",["number"]),On(r,"max",["number"]),r=Math.max(n,r),t<n||t>r)throw new Error(xn(e)+" must be at least "+n+" and at most "+r+", but was actually "+t)},En=function(t,e,n,r){On(t,e,["number","undefined"]),"number"==typeof t&&Nn(t,e,n,r)},jn=function(t,e,n){if(On(t,e,["number"]),t%n!=0)throw new Error(xn(e)+" must be a multiple of "+n+", but was actually "+t)},Mn=function(t,e){if(!Number.isInteger(t))throw new Error(xn(e)+" must be an integer, but was actually "+t)},In=function(t,e){if(![1,0].includes(Math.sign(t)))throw new Error(xn(e)+" must be a positive number or 0, but was actually "+t)},Un=new Uint16Array(256),Vn=0;Vn<256;Vn++)Un[Vn]=Vn;Un[22]=g(""),Un[24]=g("˘"),Un[25]=g("ˇ"),Un[26]=g("ˆ"),Un[27]=g("˙"),Un[28]=g("˝"),Un[29]=g("˛"),Un[30]=g("˚"),Un[31]=g("˜"),Un[127]=g("�"),Un[128]=g("•"),Un[129]=g("†"),Un[130]=g("‡"),Un[131]=g("…"),Un[132]=g("—"),Un[133]=g("–"),Un[134]=g("ƒ"),Un[135]=g("⁄"),Un[136]=g("‹"),Un[137]=g("›"),Un[138]=g("−"),Un[139]=g("‰"),Un[140]=g("„"),Un[141]=g("“"),Un[142]=g("”"),Un[143]=g("‘"),Un[144]=g("’"),Un[145]=g("‚"),Un[146]=g("™"),Un[147]=g("ﬁ"),Un[148]=g("ﬂ"),Un[149]=g("Ł"),Un[150]=g("Œ"),Un[151]=g("Š"),Un[152]=g("Ÿ"),Un[153]=g("Ž"),Un[154]=g("ı"),Un[155]=g("ł"),Un[156]=g("œ"),Un[157]=g("š"),Un[158]=g("ž"),Un[159]=g("�"),Un[160]=g("€"),Un[173]=g("�");var Wn,qn=function(t){for(var e=new Array(t.length),n=0,r=t.length;n<r;n++)e[n]=Un[t[n]];return String.fromCodePoint.apply(String,e)},Ln=function(){function t(t){this.populate=t,this.value=void 0}return t.prototype.getValue=function(){return this.value},t.prototype.access=function(){return this.value||(this.value=this.populate()),this.value},t.prototype.invalidate=function(){this.value=void 0},t.populatedBy=function(e){return new t(e)},t}(),Kn=function(t){function e(e,n){var r="Method "+e+"."+n+"() not implemented";return t.call(this,r)||this}return n(e,t),e}(Error),Gn=function(t){function e(e){var n="Cannot construct "+e+" - it has a private constructor";return t.call(this,n)||this}return n(e,t),e}(Error),Hn=function(t){function e(e,n){var r=function(t){var e,n;return null!==(e=null==t?void 0:t.name)&&void 0!==e?e:null===(n=null==t?void 0:t.constructor)||void 0===n?void 0:n.name},i="Expected instance of "+(Array.isArray(e)?e.map(r):[r(e)]).join(" or ")+", but got instance of "+(n?r(n):n);return t.call(this,i)||this}return n(e,t),e}(Error),_n=function(t){function e(e){var n=e+" stream encoding not supported";return t.call(this,n)||this}return n(e,t),e}(Error),Xn=function(t){function e(e,n){var r="Cannot call "+e+"."+n+"() more than once";return t.call(this,r)||this}return n(e,t),e}(Error),Zn=function(t){function e(e){var n="Missing catalog (ref="+e+")";return t.call(this,n)||this}return n(e,t),e}(Error),Yn=function(t){function e(){return t.call(this,"Can't embed page with missing Contents")||this}return n(e,t),e}(Error),Jn=function(t){function e(e){var n,r,i,o="Unrecognized stream type: "+(null!==(i=null!==(r=null===(n=null==e?void 0:e.contructor)||void 0===n?void 0:n.name)&&void 0!==r?r:null==e?void 0:e.name)&&void 0!==i?i:e);return t.call(this,o)||this}return n(e,t),e}(Error),Qn=function(t){function e(){return t.call(this,"Found mismatched contexts while embedding pages. All pages in the array passed to `PDFDocument.embedPages()` must be from the same document.")||this}return n(e,t),e}(Error),$n=function(t){function e(e){var n="Attempted to convert PDFArray with "+e+" elements to rectangle, but must have exactly 4 elements.";return t.call(this,n)||this}return n(e,t),e}(Error),tr=function(t){function e(e){var n='Attempted to convert "'+e+'" to a date, but it does not match the PDF date string format.';return t.call(this,n)||this}return n(e,t),e}(Error),er=function(t){function e(e,n){var r="Invalid targetIndex specified: targetIndex="+e+" must be less than Count="+n;return t.call(this,r)||this}return n(e,t),e}(Error),nr=function(t){function e(e,n){var r="Failed to "+n+" at targetIndex="+e+" due to corrupt page tree: It is likely that one or more 'Count' entries are invalid";return t.call(this,r)||this}return n(e,t),e}(Error),rr=function(t){function e(e,n,r){var i="index should be at least "+n+" and at most "+r+", but was actually "+e;return t.call(this,i)||this}return n(e,t),e}(Error),ir=function(t){function e(){return t.call(this,"Attempted to set invalid field value")||this}return n(e,t),e}(Error),or=function(t){function e(){return t.call(this,"Attempted to select multiple values for single-select field")||this}return n(e,t),e}(Error),ar=function(t){function e(e){var n="No /DA (default appearance) entry found for field: "+e;return t.call(this,n)||this}return n(e,t),e}(Error),sr=function(t){function e(e){var n="No Tf operator found for DA of field: "+e;return t.call(this,n)||this}return n(e,t),e}(Error),lr=function(t){function e(e,n){var r="Failed to parse number (line:"+e.line+" col:"+e.column+" offset="+e.offset+'): "'+n+'"';return t.call(this,r)||this}return n(e,t),e}(Error),hr=function(t){function e(e,n){var r="Failed to parse PDF document (line:"+e.line+" col:"+e.column+" offset="+e.offset+"): "+n;return t.call(this,r)||this}return n(e,t),e}(Error),ur=function(t){function e(e,n,r){var i="Expected next byte to be "+n+" but it was actually "+r;return t.call(this,e,i)||this}return n(e,t),e}(hr),cr=function(t){function e(e,n){var r="Failed to parse PDF object starting with the following byte: "+n;return t.call(this,e,r)||this}return n(e,t),e}(hr),dr=function(t){function e(e){return t.call(this,e,"Failed to parse invalid PDF object")||this}return n(e,t),e}(hr),fr=function(t){function e(e){return t.call(this,e,"Failed to parse PDF stream")||this}return n(e,t),e}(hr),pr=function(t){function e(e){return t.call(this,e,"Failed to parse PDF literal string due to unbalanced parenthesis")||this}return n(e,t),e}(hr),gr=function(t){function e(e){return t.call(this,e,"Parser stalled")||this}return n(e,t),e}(hr),vr=function(t){function e(e){return t.call(this,e,"No PDF header found")||this}return n(e,t),e}(hr),yr=function(t){function e(e,n){var r="Did not find expected keyword '"+U(n)+"'";return t.call(this,e,r)||this}return n(e,t),e}(hr);!function(t){t[t.Null=0]="Null",t[t.Backspace=8]="Backspace",t[t.Tab=9]="Tab",t[t.Newline=10]="Newline",t[t.FormFeed=12]="FormFeed",t[t.CarriageReturn=13]="CarriageReturn",t[t.Space=32]="Space",t[t.ExclamationPoint=33]="ExclamationPoint",t[t.Hash=35]="Hash",t[t.Percent=37]="Percent",t[t.LeftParen=40]="LeftParen",t[t.RightParen=41]="RightParen",t[t.Plus=43]="Plus",t[t.Minus=45]="Minus",t[t.Dash=45]="Dash",t[t.Period=46]="Period",t[t.ForwardSlash=47]="ForwardSlash",t[t.Zero=48]="Zero",t[t.One=49]="One",t[t.Two=50]="Two",t[t.Three=51]="Three",t[t.Four=52]="Four",t[t.Five=53]="Five",t[t.Six=54]="Six",t[t.Seven=55]="Seven",t[t.Eight=56]="Eight",t[t.Nine=57]="Nine",t[t.LessThan=60]="LessThan",t[t.GreaterThan=62]="GreaterThan",t[t.A=65]="A",t[t.D=68]="D",t[t.E=69]="E",t[t.F=70]="F",t[t.O=79]="O",t[t.P=80]="P",t[t.R=82]="R",t[t.LeftSquareBracket=91]="LeftSquareBracket",t[t.BackSlash=92]="BackSlash",t[t.RightSquareBracket=93]="RightSquareBracket",t[t.a=97]="a",t[t.b=98]="b",t[t.d=100]="d",t[t.e=101]="e",t[t.f=102]="f",t[t.i=105]="i",t[t.j=106]="j",t[t.l=108]="l",t[t.m=109]="m",t[t.n=110]="n",t[t.o=111]="o",t[t.r=114]="r",t[t.s=115]="s",t[t.t=116]="t",t[t.u=117]="u",t[t.x=120]="x",t[t.LeftCurly=123]="LeftCurly",t[t.RightCurly=125]="RightCurly",t[t.Tilde=126]="Tilde"}(Wn||(Wn={}));var mr=Wn,br=ft((function(t,e){var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;function r(t,e){return Object.prototype.hasOwnProperty.call(t,e)}e.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var n=e.shift();if(n){if("object"!=typeof n)throw new TypeError(n+"must be non-object");for(var i in n)r(n,i)&&(t[i]=n[i])}}return t},e.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var i={arraySet:function(t,e,n,r,i){if(e.subarray&&t.subarray)t.set(e.subarray(n,n+r),i);else for(var o=0;o<r;o++)t[i+o]=e[n+o]},flattenChunks:function(t){var e,n,r,i,o,a;for(r=0,e=0,n=t.length;e<n;e++)r+=t[e].length;for(a=new Uint8Array(r),i=0,e=0,n=t.length;e<n;e++)o=t[e],a.set(o,i),i+=o.length;return a}},o={arraySet:function(t,e,n,r,i){for(var o=0;o<r;o++)t[i+o]=e[n+o]},flattenChunks:function(t){return[].concat.apply([],t)}};e.setTyped=function(t){t?(e.Buf8=Uint8Array,e.Buf16=Uint16Array,e.Buf32=Int32Array,e.assign(e,i)):(e.Buf8=Array,e.Buf16=Array,e.Buf32=Array,e.assign(e,o))},e.setTyped(n)}));function wr(t){for(var e=t.length;--e>=0;)t[e]=0}var xr=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],kr=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],Fr=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],Sr=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Cr=new Array(576);wr(Cr);var Ar=new Array(60);wr(Ar);var Tr=new Array(512);wr(Tr);var Pr=new Array(256);wr(Pr);var zr=new Array(29);wr(zr);var Rr,Or,Dr,Br=new Array(30);function Nr(t,e,n,r,i){this.static_tree=t,this.extra_bits=e,this.extra_base=n,this.elems=r,this.max_length=i,this.has_stree=t&&t.length}function Er(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function jr(t){return t<256?Tr[t]:Tr[256+(t>>>7)]}function Mr(t,e){t.pending_buf[t.pending++]=255&e,t.pending_buf[t.pending++]=e>>>8&255}function Ir(t,e,n){t.bi_valid>16-n?(t.bi_buf|=e<<t.bi_valid&65535,Mr(t,t.bi_buf),t.bi_buf=e>>16-t.bi_valid,t.bi_valid+=n-16):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=n)}function Ur(t,e,n){Ir(t,n[2*e],n[2*e+1])}function Vr(t,e){var n=0;do{n|=1&t,t>>>=1,n<<=1}while(--e>0);return n>>>1}function Wr(t,e,n){var r,i,o=new Array(16),a=0;for(r=1;r<=15;r++)o[r]=a=a+n[r-1]<<1;for(i=0;i<=e;i++){var s=t[2*i+1];0!==s&&(t[2*i]=Vr(o[s]++,s))}}function qr(t){var e;for(e=0;e<286;e++)t.dyn_ltree[2*e]=0;for(e=0;e<30;e++)t.dyn_dtree[2*e]=0;for(e=0;e<19;e++)t.bl_tree[2*e]=0;t.dyn_ltree[512]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function Lr(t){t.bi_valid>8?Mr(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function Kr(t,e,n,r){var i=2*e,o=2*n;return t[i]<t[o]||t[i]===t[o]&&r[e]<=r[n]}function Gr(t,e,n){for(var r=t.heap[n],i=n<<1;i<=t.heap_len&&(i<t.heap_len&&Kr(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!Kr(e,r,t.heap[i],t.depth));)t.heap[n]=t.heap[i],n=i,i<<=1;t.heap[n]=r}function Hr(t,e,n){var r,i,o,a,s=0;if(0!==t.last_lit)do{r=t.pending_buf[t.d_buf+2*s]<<8|t.pending_buf[t.d_buf+2*s+1],i=t.pending_buf[t.l_buf+s],s++,0===r?Ur(t,i,e):(Ur(t,(o=Pr[i])+256+1,e),0!==(a=xr[o])&&Ir(t,i-=zr[o],a),Ur(t,o=jr(--r),n),0!==(a=kr[o])&&Ir(t,r-=Br[o],a))}while(s<t.last_lit);Ur(t,256,e)}function _r(t,e){var n,r,i,o=e.dyn_tree,a=e.stat_desc.static_tree,s=e.stat_desc.has_stree,l=e.stat_desc.elems,h=-1;for(t.heap_len=0,t.heap_max=573,n=0;n<l;n++)0!==o[2*n]?(t.heap[++t.heap_len]=h=n,t.depth[n]=0):o[2*n+1]=0;for(;t.heap_len<2;)o[2*(i=t.heap[++t.heap_len]=h<2?++h:0)]=1,t.depth[i]=0,t.opt_len--,s&&(t.static_len-=a[2*i+1]);for(e.max_code=h,n=t.heap_len>>1;n>=1;n--)Gr(t,o,n);i=l;do{n=t.heap[1],t.heap[1]=t.heap[t.heap_len--],Gr(t,o,1),r=t.heap[1],t.heap[--t.heap_max]=n,t.heap[--t.heap_max]=r,o[2*i]=o[2*n]+o[2*r],t.depth[i]=(t.depth[n]>=t.depth[r]?t.depth[n]:t.depth[r])+1,o[2*n+1]=o[2*r+1]=i,t.heap[1]=i++,Gr(t,o,1)}while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],function(t,e){var n,r,i,o,a,s,l=e.dyn_tree,h=e.max_code,u=e.stat_desc.static_tree,c=e.stat_desc.has_stree,d=e.stat_desc.extra_bits,f=e.stat_desc.extra_base,p=e.stat_desc.max_length,g=0;for(o=0;o<=15;o++)t.bl_count[o]=0;for(l[2*t.heap[t.heap_max]+1]=0,n=t.heap_max+1;n<573;n++)(o=l[2*l[2*(r=t.heap[n])+1]+1]+1)>p&&(o=p,g++),l[2*r+1]=o,r>h||(t.bl_count[o]++,a=0,r>=f&&(a=d[r-f]),s=l[2*r],t.opt_len+=s*(o+a),c&&(t.static_len+=s*(u[2*r+1]+a)));if(0!==g){do{for(o=p-1;0===t.bl_count[o];)o--;t.bl_count[o]--,t.bl_count[o+1]+=2,t.bl_count[p]--,g-=2}while(g>0);for(o=p;0!==o;o--)for(r=t.bl_count[o];0!==r;)(i=t.heap[--n])>h||(l[2*i+1]!==o&&(t.opt_len+=(o-l[2*i+1])*l[2*i],l[2*i+1]=o),r--)}}(t,e),Wr(o,h,t.bl_count)}function Xr(t,e,n){var r,i,o=-1,a=e[1],s=0,l=7,h=4;for(0===a&&(l=138,h=3),e[2*(n+1)+1]=65535,r=0;r<=n;r++)i=a,a=e[2*(r+1)+1],++s<l&&i===a||(s<h?t.bl_tree[2*i]+=s:0!==i?(i!==o&&t.bl_tree[2*i]++,t.bl_tree[32]++):s<=10?t.bl_tree[34]++:t.bl_tree[36]++,s=0,o=i,0===a?(l=138,h=3):i===a?(l=6,h=3):(l=7,h=4))}function Zr(t,e,n){var r,i,o=-1,a=e[1],s=0,l=7,h=4;for(0===a&&(l=138,h=3),r=0;r<=n;r++)if(i=a,a=e[2*(r+1)+1],!(++s<l&&i===a)){if(s<h)do{Ur(t,i,t.bl_tree)}while(0!=--s);else 0!==i?(i!==o&&(Ur(t,i,t.bl_tree),s--),Ur(t,16,t.bl_tree),Ir(t,s-3,2)):s<=10?(Ur(t,17,t.bl_tree),Ir(t,s-3,3)):(Ur(t,18,t.bl_tree),Ir(t,s-11,7));s=0,o=i,0===a?(l=138,h=3):i===a?(l=6,h=3):(l=7,h=4)}}wr(Br);var Yr=!1;function Jr(t,e,n,r){Ir(t,0+(r?1:0),3),function(t,e,n,r){Lr(t),r&&(Mr(t,n),Mr(t,~n)),br.arraySet(t.pending_buf,t.window,e,n,t.pending),t.pending+=n}(t,e,n,!0)}var Qr={_tr_init:function(t){Yr||(!function(){var t,e,n,r,i,o=new Array(16);for(n=0,r=0;r<28;r++)for(zr[r]=n,t=0;t<1<<xr[r];t++)Pr[n++]=r;for(Pr[n-1]=r,i=0,r=0;r<16;r++)for(Br[r]=i,t=0;t<1<<kr[r];t++)Tr[i++]=r;for(i>>=7;r<30;r++)for(Br[r]=i<<7,t=0;t<1<<kr[r]-7;t++)Tr[256+i++]=r;for(e=0;e<=15;e++)o[e]=0;for(t=0;t<=143;)Cr[2*t+1]=8,t++,o[8]++;for(;t<=255;)Cr[2*t+1]=9,t++,o[9]++;for(;t<=279;)Cr[2*t+1]=7,t++,o[7]++;for(;t<=287;)Cr[2*t+1]=8,t++,o[8]++;for(Wr(Cr,287,o),t=0;t<30;t++)Ar[2*t+1]=5,Ar[2*t]=Vr(t,5);Rr=new Nr(Cr,xr,257,286,15),Or=new Nr(Ar,kr,0,30,15),Dr=new Nr(new Array(0),Fr,0,19,7)}(),Yr=!0),t.l_desc=new Er(t.dyn_ltree,Rr),t.d_desc=new Er(t.dyn_dtree,Or),t.bl_desc=new Er(t.bl_tree,Dr),t.bi_buf=0,t.bi_valid=0,qr(t)},_tr_stored_block:Jr,_tr_flush_block:function(t,e,n,r){var i,o,a=0;t.level>0?(2===t.strm.data_type&&(t.strm.data_type=function(t){var e,n=4093624447;for(e=0;e<=31;e++,n>>>=1)if(1&n&&0!==t.dyn_ltree[2*e])return 0;if(0!==t.dyn_ltree[18]||0!==t.dyn_ltree[20]||0!==t.dyn_ltree[26])return 1;for(e=32;e<256;e++)if(0!==t.dyn_ltree[2*e])return 1;return 0}(t)),_r(t,t.l_desc),_r(t,t.d_desc),a=function(t){var e;for(Xr(t,t.dyn_ltree,t.l_desc.max_code),Xr(t,t.dyn_dtree,t.d_desc.max_code),_r(t,t.bl_desc),e=18;e>=3&&0===t.bl_tree[2*Sr[e]+1];e--);return t.opt_len+=3*(e+1)+5+5+4,e}(t),i=t.opt_len+3+7>>>3,(o=t.static_len+3+7>>>3)<=i&&(i=o)):i=o=n+5,n+4<=i&&-1!==e?Jr(t,e,n,r):4===t.strategy||o===i?(Ir(t,2+(r?1:0),3),Hr(t,Cr,Ar)):(Ir(t,4+(r?1:0),3),function(t,e,n,r){var i;for(Ir(t,e-257,5),Ir(t,n-1,5),Ir(t,r-4,4),i=0;i<r;i++)Ir(t,t.bl_tree[2*Sr[i]+1],3);Zr(t,t.dyn_ltree,e-1),Zr(t,t.dyn_dtree,n-1)}(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),Hr(t,t.dyn_ltree,t.dyn_dtree)),qr(t),r&&Lr(t)},_tr_tally:function(t,e,n){return t.pending_buf[t.d_buf+2*t.last_lit]=e>>>8&255,t.pending_buf[t.d_buf+2*t.last_lit+1]=255&e,t.pending_buf[t.l_buf+t.last_lit]=255&n,t.last_lit++,0===e?t.dyn_ltree[2*n]++:(t.matches++,e--,t.dyn_ltree[2*(Pr[n]+256+1)]++,t.dyn_dtree[2*jr(e)]++),t.last_lit===t.lit_bufsize-1},_tr_align:function(t){Ir(t,2,3),Ur(t,256,Cr),function(t){16===t.bi_valid?(Mr(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=255&t.bi_buf,t.bi_buf>>=8,t.bi_valid-=8)}(t)}};var $r=function(t,e,n,r){for(var i=65535&t|0,o=t>>>16&65535|0,a=0;0!==n;){n-=a=n>2e3?2e3:n;do{o=o+(i=i+e[r++]|0)|0}while(--a);i%=65521,o%=65521}return i|o<<16|0};var ti=function(){for(var t,e=[],n=0;n<256;n++){t=n;for(var r=0;r<8;r++)t=1&t?3988292384^t>>>1:t>>>1;e[n]=t}return e}();var ei,ni=function(t,e,n,r){var i=ti,o=r+n;t^=-1;for(var a=r;a<o;a++)t=t>>>8^i[255&(t^e[a])];return-1^t},ri={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"};function ii(t,e){return t.msg=ri[e],e}function oi(t){return(t<<1)-(t>4?9:0)}function ai(t){for(var e=t.length;--e>=0;)t[e]=0}function si(t){var e=t.state,n=e.pending;n>t.avail_out&&(n=t.avail_out),0!==n&&(br.arraySet(t.output,e.pending_buf,e.pending_out,n,t.next_out),t.next_out+=n,e.pending_out+=n,t.total_out+=n,t.avail_out-=n,e.pending-=n,0===e.pending&&(e.pending_out=0))}function li(t,e){Qr._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,si(t.strm)}function hi(t,e){t.pending_buf[t.pending++]=e}function ui(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=255&e}function ci(t,e,n,r){var i=t.avail_in;return i>r&&(i=r),0===i?0:(t.avail_in-=i,br.arraySet(e,t.input,t.next_in,i,n),1===t.state.wrap?t.adler=$r(t.adler,e,i,n):2===t.state.wrap&&(t.adler=ni(t.adler,e,i,n)),t.next_in+=i,t.total_in+=i,i)}function di(t,e){var n,r,i=t.max_chain_length,o=t.strstart,a=t.prev_length,s=t.nice_match,l=t.strstart>t.w_size-262?t.strstart-(t.w_size-262):0,h=t.window,u=t.w_mask,c=t.prev,d=t.strstart+258,f=h[o+a-1],p=h[o+a];t.prev_length>=t.good_match&&(i>>=2),s>t.lookahead&&(s=t.lookahead);do{if(h[(n=e)+a]===p&&h[n+a-1]===f&&h[n]===h[o]&&h[++n]===h[o+1]){o+=2,n++;do{}while(h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&o<d);if(r=258-(d-o),o=d-258,r>a){if(t.match_start=e,a=r,r>=s)break;f=h[o+a-1],p=h[o+a]}}}while((e=c[e&u])>l&&0!=--i);return a<=t.lookahead?a:t.lookahead}function fi(t){var e,n,r,i,o,a=t.w_size;do{if(i=t.window_size-t.lookahead-t.strstart,t.strstart>=a+(a-262)){br.arraySet(t.window,t.window,a,a,0),t.match_start-=a,t.strstart-=a,t.block_start-=a,e=n=t.hash_size;do{r=t.head[--e],t.head[e]=r>=a?r-a:0}while(--n);e=n=a;do{r=t.prev[--e],t.prev[e]=r>=a?r-a:0}while(--n);i+=a}if(0===t.strm.avail_in)break;if(n=ci(t.strm,t.window,t.strstart+t.lookahead,i),t.lookahead+=n,t.lookahead+t.insert>=3)for(o=t.strstart-t.insert,t.ins_h=t.window[o],t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+3-1])&t.hash_mask,t.prev[o&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=o,o++,t.insert--,!(t.lookahead+t.insert<3)););}while(t.lookahead<262&&0!==t.strm.avail_in)}function pi(t,e){for(var n,r;;){if(t.lookahead<262){if(fi(t),t.lookahead<262&&0===e)return 1;if(0===t.lookahead)break}if(n=0,t.lookahead>=3&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),0!==n&&t.strstart-n<=t.w_size-262&&(t.match_length=di(t,n)),t.match_length>=3)if(r=Qr._tr_tally(t,t.strstart-t.match_start,t.match_length-3),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=3){t.match_length--;do{t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart}while(0!=--t.match_length);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else r=Qr._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(r&&(li(t,!1),0===t.strm.avail_out))return 1}return t.insert=t.strstart<2?t.strstart:2,4===e?(li(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(li(t,!1),0===t.strm.avail_out)?1:2}function gi(t,e){for(var n,r,i;;){if(t.lookahead<262){if(fi(t),t.lookahead<262&&0===e)return 1;if(0===t.lookahead)break}if(n=0,t.lookahead>=3&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=2,0!==n&&t.prev_length<t.max_lazy_match&&t.strstart-n<=t.w_size-262&&(t.match_length=di(t,n),t.match_length<=5&&(1===t.strategy||3===t.match_length&&t.strstart-t.match_start>4096)&&(t.match_length=2)),t.prev_length>=3&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-3,r=Qr._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-3),t.lookahead-=t.prev_length-1,t.prev_length-=2;do{++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart)}while(0!=--t.prev_length);if(t.match_available=0,t.match_length=2,t.strstart++,r&&(li(t,!1),0===t.strm.avail_out))return 1}else if(t.match_available){if((r=Qr._tr_tally(t,0,t.window[t.strstart-1]))&&li(t,!1),t.strstart++,t.lookahead--,0===t.strm.avail_out)return 1}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(r=Qr._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<2?t.strstart:2,4===e?(li(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(li(t,!1),0===t.strm.avail_out)?1:2}function vi(t,e,n,r,i){this.good_length=t,this.max_lazy=e,this.nice_length=n,this.max_chain=r,this.func=i}function yi(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=8,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new br.Buf16(1146),this.dyn_dtree=new br.Buf16(122),this.bl_tree=new br.Buf16(78),ai(this.dyn_ltree),ai(this.dyn_dtree),ai(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new br.Buf16(16),this.heap=new br.Buf16(573),ai(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new br.Buf16(573),ai(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function mi(t){var e;return t&&t.state?(t.total_in=t.total_out=0,t.data_type=2,(e=t.state).pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?42:113,t.adler=2===e.wrap?0:1,e.last_flush=0,Qr._tr_init(e),0):ii(t,-2)}function bi(t){var e,n=mi(t);return 0===n&&((e=t.state).window_size=2*e.w_size,ai(e.head),e.max_lazy_match=ei[e.level].max_lazy,e.good_match=ei[e.level].good_length,e.nice_match=ei[e.level].nice_length,e.max_chain_length=ei[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=2,e.match_available=0,e.ins_h=0),n}function wi(t,e,n,r,i,o){if(!t)return-2;var a=1;if(-1===e&&(e=6),r<0?(a=0,r=-r):r>15&&(a=2,r-=16),i<1||i>9||8!==n||r<8||r>15||e<0||e>9||o<0||o>4)return ii(t,-2);8===r&&(r=9);var s=new yi;return t.state=s,s.strm=t,s.wrap=a,s.gzhead=null,s.w_bits=r,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+3-1)/3),s.window=new br.Buf8(2*s.w_size),s.head=new br.Buf16(s.hash_size),s.prev=new br.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=4*s.lit_bufsize,s.pending_buf=new br.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=o,s.method=n,bi(t)}ei=[new vi(0,0,0,0,(function(t,e){var n=65535;for(n>t.pending_buf_size-5&&(n=t.pending_buf_size-5);;){if(t.lookahead<=1){if(fi(t),0===t.lookahead&&0===e)return 1;if(0===t.lookahead)break}t.strstart+=t.lookahead,t.lookahead=0;var r=t.block_start+n;if((0===t.strstart||t.strstart>=r)&&(t.lookahead=t.strstart-r,t.strstart=r,li(t,!1),0===t.strm.avail_out))return 1;if(t.strstart-t.block_start>=t.w_size-262&&(li(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?(li(t,!0),0===t.strm.avail_out?3:4):(t.strstart>t.block_start&&(li(t,!1),t.strm.avail_out),1)})),new vi(4,4,8,4,pi),new vi(4,5,16,8,pi),new vi(4,6,32,32,pi),new vi(4,4,16,16,gi),new vi(8,16,32,32,gi),new vi(8,16,128,128,gi),new vi(8,32,128,256,gi),new vi(32,128,258,1024,gi),new vi(32,258,258,4096,gi)];var xi={deflateInit:function(t,e){return wi(t,e,8,15,8,0)},deflateInit2:wi,deflateReset:bi,deflateResetKeep:mi,deflateSetHeader:function(t,e){return t&&t.state?2!==t.state.wrap?-2:(t.state.gzhead=e,0):-2},deflate:function(t,e){var n,r,i,o;if(!t||!t.state||e>5||e<0)return t?ii(t,-2):-2;if(r=t.state,!t.output||!t.input&&0!==t.avail_in||666===r.status&&4!==e)return ii(t,0===t.avail_out?-5:-2);if(r.strm=t,n=r.last_flush,r.last_flush=e,42===r.status)if(2===r.wrap)t.adler=0,hi(r,31),hi(r,139),hi(r,8),r.gzhead?(hi(r,(r.gzhead.text?1:0)+(r.gzhead.hcrc?2:0)+(r.gzhead.extra?4:0)+(r.gzhead.name?8:0)+(r.gzhead.comment?16:0)),hi(r,255&r.gzhead.time),hi(r,r.gzhead.time>>8&255),hi(r,r.gzhead.time>>16&255),hi(r,r.gzhead.time>>24&255),hi(r,9===r.level?2:r.strategy>=2||r.level<2?4:0),hi(r,255&r.gzhead.os),r.gzhead.extra&&r.gzhead.extra.length&&(hi(r,255&r.gzhead.extra.length),hi(r,r.gzhead.extra.length>>8&255)),r.gzhead.hcrc&&(t.adler=ni(t.adler,r.pending_buf,r.pending,0)),r.gzindex=0,r.status=69):(hi(r,0),hi(r,0),hi(r,0),hi(r,0),hi(r,0),hi(r,9===r.level?2:r.strategy>=2||r.level<2?4:0),hi(r,3),r.status=113);else{var a=8+(r.w_bits-8<<4)<<8;a|=(r.strategy>=2||r.level<2?0:r.level<6?1:6===r.level?2:3)<<6,0!==r.strstart&&(a|=32),a+=31-a%31,r.status=113,ui(r,a),0!==r.strstart&&(ui(r,t.adler>>>16),ui(r,65535&t.adler)),t.adler=1}if(69===r.status)if(r.gzhead.extra){for(i=r.pending;r.gzindex<(65535&r.gzhead.extra.length)&&(r.pending!==r.pending_buf_size||(r.gzhead.hcrc&&r.pending>i&&(t.adler=ni(t.adler,r.pending_buf,r.pending-i,i)),si(t),i=r.pending,r.pending!==r.pending_buf_size));)hi(r,255&r.gzhead.extra[r.gzindex]),r.gzindex++;r.gzhead.hcrc&&r.pending>i&&(t.adler=ni(t.adler,r.pending_buf,r.pending-i,i)),r.gzindex===r.gzhead.extra.length&&(r.gzindex=0,r.status=73)}else r.status=73;if(73===r.status)if(r.gzhead.name){i=r.pending;do{if(r.pending===r.pending_buf_size&&(r.gzhead.hcrc&&r.pending>i&&(t.adler=ni(t.adler,r.pending_buf,r.pending-i,i)),si(t),i=r.pending,r.pending===r.pending_buf_size)){o=1;break}o=r.gzindex<r.gzhead.name.length?255&r.gzhead.name.charCodeAt(r.gzindex++):0,hi(r,o)}while(0!==o);r.gzhead.hcrc&&r.pending>i&&(t.adler=ni(t.adler,r.pending_buf,r.pending-i,i)),0===o&&(r.gzindex=0,r.status=91)}else r.status=91;if(91===r.status)if(r.gzhead.comment){i=r.pending;do{if(r.pending===r.pending_buf_size&&(r.gzhead.hcrc&&r.pending>i&&(t.adler=ni(t.adler,r.pending_buf,r.pending-i,i)),si(t),i=r.pending,r.pending===r.pending_buf_size)){o=1;break}o=r.gzindex<r.gzhead.comment.length?255&r.gzhead.comment.charCodeAt(r.gzindex++):0,hi(r,o)}while(0!==o);r.gzhead.hcrc&&r.pending>i&&(t.adler=ni(t.adler,r.pending_buf,r.pending-i,i)),0===o&&(r.status=103)}else r.status=103;if(103===r.status&&(r.gzhead.hcrc?(r.pending+2>r.pending_buf_size&&si(t),r.pending+2<=r.pending_buf_size&&(hi(r,255&t.adler),hi(r,t.adler>>8&255),t.adler=0,r.status=113)):r.status=113),0!==r.pending){if(si(t),0===t.avail_out)return r.last_flush=-1,0}else if(0===t.avail_in&&oi(e)<=oi(n)&&4!==e)return ii(t,-5);if(666===r.status&&0!==t.avail_in)return ii(t,-5);if(0!==t.avail_in||0!==r.lookahead||0!==e&&666!==r.status){var s=2===r.strategy?function(t,e){for(var n;;){if(0===t.lookahead&&(fi(t),0===t.lookahead)){if(0===e)return 1;break}if(t.match_length=0,n=Qr._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,n&&(li(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?(li(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(li(t,!1),0===t.strm.avail_out)?1:2}(r,e):3===r.strategy?function(t,e){for(var n,r,i,o,a=t.window;;){if(t.lookahead<=258){if(fi(t),t.lookahead<=258&&0===e)return 1;if(0===t.lookahead)break}if(t.match_length=0,t.lookahead>=3&&t.strstart>0&&(r=a[i=t.strstart-1])===a[++i]&&r===a[++i]&&r===a[++i]){o=t.strstart+258;do{}while(r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&i<o);t.match_length=258-(o-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=3?(n=Qr._tr_tally(t,1,t.match_length-3),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(n=Qr._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),n&&(li(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?(li(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&(li(t,!1),0===t.strm.avail_out)?1:2}(r,e):ei[r.level].func(r,e);if(3!==s&&4!==s||(r.status=666),1===s||3===s)return 0===t.avail_out&&(r.last_flush=-1),0;if(2===s&&(1===e?Qr._tr_align(r):5!==e&&(Qr._tr_stored_block(r,0,0,!1),3===e&&(ai(r.head),0===r.lookahead&&(r.strstart=0,r.block_start=0,r.insert=0))),si(t),0===t.avail_out))return r.last_flush=-1,0}return 4!==e?0:r.wrap<=0?1:(2===r.wrap?(hi(r,255&t.adler),hi(r,t.adler>>8&255),hi(r,t.adler>>16&255),hi(r,t.adler>>24&255),hi(r,255&t.total_in),hi(r,t.total_in>>8&255),hi(r,t.total_in>>16&255),hi(r,t.total_in>>24&255)):(ui(r,t.adler>>>16),ui(r,65535&t.adler)),si(t),r.wrap>0&&(r.wrap=-r.wrap),0!==r.pending?0:1)},deflateEnd:function(t){var e;return t&&t.state?42!==(e=t.state.status)&&69!==e&&73!==e&&91!==e&&103!==e&&113!==e&&666!==e?ii(t,-2):(t.state=null,113===e?ii(t,-3):0):-2},deflateSetDictionary:function(t,e){var n,r,i,o,a,s,l,h,u=e.length;if(!t||!t.state)return-2;if(2===(o=(n=t.state).wrap)||1===o&&42!==n.status||n.lookahead)return-2;for(1===o&&(t.adler=$r(t.adler,e,u,0)),n.wrap=0,u>=n.w_size&&(0===o&&(ai(n.head),n.strstart=0,n.block_start=0,n.insert=0),h=new br.Buf8(n.w_size),br.arraySet(h,e,u-n.w_size,n.w_size,0),e=h,u=n.w_size),a=t.avail_in,s=t.next_in,l=t.input,t.avail_in=u,t.next_in=0,t.input=e,fi(n);n.lookahead>=3;){r=n.strstart,i=n.lookahead-2;do{n.ins_h=(n.ins_h<<n.hash_shift^n.window[r+3-1])&n.hash_mask,n.prev[r&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=r,r++}while(--i);n.strstart=r,n.lookahead=2,fi(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=2,n.match_available=0,t.next_in=s,t.input=l,t.avail_in=a,n.wrap=o,0},deflateInfo:"pako deflate (from Nodeca project)"},ki=!0,Fi=!0;try{String.fromCharCode.apply(null,[0])}catch(t){ki=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(t){Fi=!1}for(var Si=new br.Buf8(256),Ci=0;Ci<256;Ci++)Si[Ci]=Ci>=252?6:Ci>=248?5:Ci>=240?4:Ci>=224?3:Ci>=192?2:1;Si[254]=Si[254]=1;function Ai(t,e){if(e<65534&&(t.subarray&&Fi||!t.subarray&&ki))return String.fromCharCode.apply(null,br.shrinkBuf(t,e));for(var n="",r=0;r<e;r++)n+=String.fromCharCode(t[r]);return n}var Ti=function(t){var e,n,r,i,o,a=t.length,s=0;for(i=0;i<a;i++)55296==(64512&(n=t.charCodeAt(i)))&&i+1<a&&56320==(64512&(r=t.charCodeAt(i+1)))&&(n=65536+(n-55296<<10)+(r-56320),i++),s+=n<128?1:n<2048?2:n<65536?3:4;for(e=new br.Buf8(s),o=0,i=0;o<s;i++)55296==(64512&(n=t.charCodeAt(i)))&&i+1<a&&56320==(64512&(r=t.charCodeAt(i+1)))&&(n=65536+(n-55296<<10)+(r-56320),i++),n<128?e[o++]=n:n<2048?(e[o++]=192|n>>>6,e[o++]=128|63&n):n<65536?(e[o++]=224|n>>>12,e[o++]=128|n>>>6&63,e[o++]=128|63&n):(e[o++]=240|n>>>18,e[o++]=128|n>>>12&63,e[o++]=128|n>>>6&63,e[o++]=128|63&n);return e},Pi=function(t){return Ai(t,t.length)},zi=function(t){for(var e=new br.Buf8(t.length),n=0,r=e.length;n<r;n++)e[n]=t.charCodeAt(n);return e},Ri=function(t,e){var n,r,i,o,a=e||t.length,s=new Array(2*a);for(r=0,n=0;n<a;)if((i=t[n++])<128)s[r++]=i;else if((o=Si[i])>4)s[r++]=65533,n+=o-1;else{for(i&=2===o?31:3===o?15:7;o>1&&n<a;)i=i<<6|63&t[n++],o--;o>1?s[r++]=65533:i<65536?s[r++]=i:(i-=65536,s[r++]=55296|i>>10&1023,s[r++]=56320|1023&i)}return Ai(s,r)},Oi=function(t,e){var n;for((e=e||t.length)>t.length&&(e=t.length),n=e-1;n>=0&&128==(192&t[n]);)n--;return n<0||0===n?e:n+Si[t[n]]>e?n:e};var Di=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0},Bi=Object.prototype.toString;function Ni(t){if(!(this instanceof Ni))return new Ni(t);this.options=br.assign({level:-1,method:8,chunkSize:16384,windowBits:15,memLevel:8,strategy:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Di,this.strm.avail_out=0;var n=xi.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(0!==n)throw new Error(ri[n]);if(e.header&&xi.deflateSetHeader(this.strm,e.header),e.dictionary){var r;if(r="string"==typeof e.dictionary?Ti(e.dictionary):"[object ArrayBuffer]"===Bi.call(e.dictionary)?new Uint8Array(e.dictionary):e.dictionary,0!==(n=xi.deflateSetDictionary(this.strm,r)))throw new Error(ri[n]);this._dict_set=!0}}function Ei(t,e){var n=new Ni(e);if(n.push(t,!0),n.err)throw n.msg||ri[n.err];return n.result}Ni.prototype.push=function(t,e){var n,r,i=this.strm,o=this.options.chunkSize;if(this.ended)return!1;r=e===~~e?e:!0===e?4:0,"string"==typeof t?i.input=Ti(t):"[object ArrayBuffer]"===Bi.call(t)?i.input=new Uint8Array(t):i.input=t,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new br.Buf8(o),i.next_out=0,i.avail_out=o),1!==(n=xi.deflate(i,r))&&0!==n)return this.onEnd(n),this.ended=!0,!1;0!==i.avail_out&&(0!==i.avail_in||4!==r&&2!==r)||("string"===this.options.to?this.onData(Pi(br.shrinkBuf(i.output,i.next_out))):this.onData(br.shrinkBuf(i.output,i.next_out)))}while((i.avail_in>0||0===i.avail_out)&&1!==n);return 4===r?(n=xi.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,0===n):2!==r||(this.onEnd(0),i.avail_out=0,!0)},Ni.prototype.onData=function(t){this.chunks.push(t)},Ni.prototype.onEnd=function(t){0===t&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=br.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var ji={Deflate:Ni,deflate:Ei,deflateRaw:function(t,e){return(e=e||{}).raw=!0,Ei(t,e)},gzip:function(t,e){return(e=e||{}).gzip=!0,Ei(t,e)}},Mi=function(t,e){var n,r,i,o,a,s,l,h,u,c,d,f,p,g,v,y,m,b,w,x,k,F,S,C,A;n=t.state,r=t.next_in,C=t.input,i=r+(t.avail_in-5),o=t.next_out,A=t.output,a=o-(e-t.avail_out),s=o+(t.avail_out-257),l=n.dmax,h=n.wsize,u=n.whave,c=n.wnext,d=n.window,f=n.hold,p=n.bits,g=n.lencode,v=n.distcode,y=(1<<n.lenbits)-1,m=(1<<n.distbits)-1;t:do{p<15&&(f+=C[r++]<<p,p+=8,f+=C[r++]<<p,p+=8),b=g[f&y];e:for(;;){if(f>>>=w=b>>>24,p-=w,0===(w=b>>>16&255))A[o++]=65535&b;else{if(!(16&w)){if(0==(64&w)){b=g[(65535&b)+(f&(1<<w)-1)];continue e}if(32&w){n.mode=12;break t}t.msg="invalid literal/length code",n.mode=30;break t}x=65535&b,(w&=15)&&(p<w&&(f+=C[r++]<<p,p+=8),x+=f&(1<<w)-1,f>>>=w,p-=w),p<15&&(f+=C[r++]<<p,p+=8,f+=C[r++]<<p,p+=8),b=v[f&m];n:for(;;){if(f>>>=w=b>>>24,p-=w,!(16&(w=b>>>16&255))){if(0==(64&w)){b=v[(65535&b)+(f&(1<<w)-1)];continue n}t.msg="invalid distance code",n.mode=30;break t}if(k=65535&b,p<(w&=15)&&(f+=C[r++]<<p,(p+=8)<w&&(f+=C[r++]<<p,p+=8)),(k+=f&(1<<w)-1)>l){t.msg="invalid distance too far back",n.mode=30;break t}if(f>>>=w,p-=w,k>(w=o-a)){if((w=k-w)>u&&n.sane){t.msg="invalid distance too far back",n.mode=30;break t}if(F=0,S=d,0===c){if(F+=h-w,w<x){x-=w;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}}else if(c<w){if(F+=h+c-w,(w-=c)<x){x-=w;do{A[o++]=d[F++]}while(--w);if(F=0,c<x){x-=w=c;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}}}else if(F+=c-w,w<x){x-=w;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}for(;x>2;)A[o++]=S[F++],A[o++]=S[F++],A[o++]=S[F++],x-=3;x&&(A[o++]=S[F++],x>1&&(A[o++]=S[F++]))}else{F=o-k;do{A[o++]=A[F++],A[o++]=A[F++],A[o++]=A[F++],x-=3}while(x>2);x&&(A[o++]=A[F++],x>1&&(A[o++]=A[F++]))}break}}break}}while(r<i&&o<s);r-=x=p>>3,f&=(1<<(p-=x<<3))-1,t.next_in=r,t.next_out=o,t.avail_in=r<i?i-r+5:5-(r-i),t.avail_out=o<s?s-o+257:257-(o-s),n.hold=f,n.bits=p},Ii=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],Ui=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Vi=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],Wi=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64],qi=function(t,e,n,r,i,o,a,s){var l,h,u,c,d,f,p,g,v,y=s.bits,m=0,b=0,w=0,x=0,k=0,F=0,S=0,C=0,A=0,T=0,P=null,z=0,R=new br.Buf16(16),O=new br.Buf16(16),D=null,B=0;for(m=0;m<=15;m++)R[m]=0;for(b=0;b<r;b++)R[e[n+b]]++;for(k=y,x=15;x>=1&&0===R[x];x--);if(k>x&&(k=x),0===x)return i[o++]=20971520,i[o++]=20971520,s.bits=1,0;for(w=1;w<x&&0===R[w];w++);for(k<w&&(k=w),C=1,m=1;m<=15;m++)if(C<<=1,(C-=R[m])<0)return-1;if(C>0&&(0===t||1!==x))return-1;for(O[1]=0,m=1;m<15;m++)O[m+1]=O[m]+R[m];for(b=0;b<r;b++)0!==e[n+b]&&(a[O[e[n+b]]++]=b);if(0===t?(P=D=a,f=19):1===t?(P=Ii,z-=257,D=Ui,B-=257,f=256):(P=Vi,D=Wi,f=-1),T=0,b=0,m=w,d=o,F=k,S=0,u=-1,c=(A=1<<k)-1,1===t&&A>852||2===t&&A>592)return 1;for(;;){p=m-S,a[b]<f?(g=0,v=a[b]):a[b]>f?(g=D[B+a[b]],v=P[z+a[b]]):(g=96,v=0),l=1<<m-S,w=h=1<<F;do{i[d+(T>>S)+(h-=l)]=p<<24|g<<16|v|0}while(0!==h);for(l=1<<m-1;T&l;)l>>=1;if(0!==l?(T&=l-1,T+=l):T=0,b++,0==--R[m]){if(m===x)break;m=e[n+a[b]]}if(m>k&&(T&c)!==u){for(0===S&&(S=k),d+=w,C=1<<(F=m-S);F+S<x&&!((C-=R[F+S])<=0);)F++,C<<=1;if(A+=1<<F,1===t&&A>852||2===t&&A>592)return 1;i[u=T&c]=k<<24|F<<16|d-o|0}}return 0!==T&&(i[d+T]=m-S<<24|64<<16|0),s.bits=k,0};function Li(t){return(t>>>24&255)+(t>>>8&65280)+((65280&t)<<8)+((255&t)<<24)}function Ki(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new br.Buf16(320),this.work=new br.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function Gi(t){var e;return t&&t.state?(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=1&e.wrap),e.mode=1,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new br.Buf32(852),e.distcode=e.distdyn=new br.Buf32(592),e.sane=1,e.back=-1,0):-2}function Hi(t){var e;return t&&t.state?((e=t.state).wsize=0,e.whave=0,e.wnext=0,Gi(t)):-2}function _i(t,e){var n,r;return t&&t.state?(r=t.state,e<0?(n=0,e=-e):(n=1+(e>>4),e<48&&(e&=15)),e&&(e<8||e>15)?-2:(null!==r.window&&r.wbits!==e&&(r.window=null),r.wrap=n,r.wbits=e,Hi(t))):-2}function Xi(t,e){var n,r;return t?(r=new Ki,t.state=r,r.window=null,0!==(n=_i(t,e))&&(t.state=null),n):-2}var Zi,Yi,Ji=!0;function Qi(t){if(Ji){var e;for(Zi=new br.Buf32(512),Yi=new br.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(qi(1,t.lens,0,288,Zi,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;qi(2,t.lens,0,32,Yi,0,t.work,{bits:5}),Ji=!1}t.lencode=Zi,t.lenbits=9,t.distcode=Yi,t.distbits=5}function $i(t,e,n,r){var i,o=t.state;return null===o.window&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new br.Buf8(o.wsize)),r>=o.wsize?(br.arraySet(o.window,e,n-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):((i=o.wsize-o.wnext)>r&&(i=r),br.arraySet(o.window,e,n-r,i,o.wnext),(r-=i)?(br.arraySet(o.window,e,n-r,r,0),o.wnext=r,o.whave=o.wsize):(o.wnext+=i,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=i))),0}var to={inflateReset:Hi,inflateReset2:_i,inflateResetKeep:Gi,inflateInit:function(t){return Xi(t,15)},inflateInit2:Xi,inflate:function(t,e){var n,r,i,o,a,s,l,h,u,c,d,f,p,g,v,y,m,b,w,x,k,F,S,C,A=0,T=new br.Buf8(4),P=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&0!==t.avail_in)return-2;12===(n=t.state).mode&&(n.mode=13),a=t.next_out,i=t.output,l=t.avail_out,o=t.next_in,r=t.input,s=t.avail_in,h=n.hold,u=n.bits,c=s,d=l,F=0;t:for(;;)switch(n.mode){case 1:if(0===n.wrap){n.mode=13;break}for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(2&n.wrap&&35615===h){n.check=0,T[0]=255&h,T[1]=h>>>8&255,n.check=ni(n.check,T,2,0),h=0,u=0,n.mode=2;break}if(n.flags=0,n.head&&(n.head.done=!1),!(1&n.wrap)||(((255&h)<<8)+(h>>8))%31){t.msg="incorrect header check",n.mode=30;break}if(8!=(15&h)){t.msg="unknown compression method",n.mode=30;break}if(u-=4,k=8+(15&(h>>>=4)),0===n.wbits)n.wbits=k;else if(k>n.wbits){t.msg="invalid window size",n.mode=30;break}n.dmax=1<<k,t.adler=n.check=1,n.mode=512&h?10:12,h=0,u=0;break;case 2:for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(n.flags=h,8!=(255&n.flags)){t.msg="unknown compression method",n.mode=30;break}if(57344&n.flags){t.msg="unknown header flags set",n.mode=30;break}n.head&&(n.head.text=h>>8&1),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=ni(n.check,T,2,0)),h=0,u=0,n.mode=3;case 3:for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.head&&(n.head.time=h),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,T[2]=h>>>16&255,T[3]=h>>>24&255,n.check=ni(n.check,T,4,0)),h=0,u=0,n.mode=4;case 4:for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.head&&(n.head.xflags=255&h,n.head.os=h>>8),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=ni(n.check,T,2,0)),h=0,u=0,n.mode=5;case 5:if(1024&n.flags){for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.length=h,n.head&&(n.head.extra_len=h),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=ni(n.check,T,2,0)),h=0,u=0}else n.head&&(n.head.extra=null);n.mode=6;case 6:if(1024&n.flags&&((f=n.length)>s&&(f=s),f&&(n.head&&(k=n.head.extra_len-n.length,n.head.extra||(n.head.extra=new Array(n.head.extra_len)),br.arraySet(n.head.extra,r,o,f,k)),512&n.flags&&(n.check=ni(n.check,r,f,o)),s-=f,o+=f,n.length-=f),n.length))break t;n.length=0,n.mode=7;case 7:if(2048&n.flags){if(0===s)break t;f=0;do{k=r[o+f++],n.head&&k&&n.length<65536&&(n.head.name+=String.fromCharCode(k))}while(k&&f<s);if(512&n.flags&&(n.check=ni(n.check,r,f,o)),s-=f,o+=f,k)break t}else n.head&&(n.head.name=null);n.length=0,n.mode=8;case 8:if(4096&n.flags){if(0===s)break t;f=0;do{k=r[o+f++],n.head&&k&&n.length<65536&&(n.head.comment+=String.fromCharCode(k))}while(k&&f<s);if(512&n.flags&&(n.check=ni(n.check,r,f,o)),s-=f,o+=f,k)break t}else n.head&&(n.head.comment=null);n.mode=9;case 9:if(512&n.flags){for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h!==(65535&n.check)){t.msg="header crc mismatch",n.mode=30;break}h=0,u=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),t.adler=n.check=0,n.mode=12;break;case 10:for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}t.adler=n.check=Li(h),h=0,u=0,n.mode=11;case 11:if(0===n.havedict)return t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,2;t.adler=n.check=1,n.mode=12;case 12:if(5===e||6===e)break t;case 13:if(n.last){h>>>=7&u,u-=7&u,n.mode=27;break}for(;u<3;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}switch(n.last=1&h,u-=1,3&(h>>>=1)){case 0:n.mode=14;break;case 1:if(Qi(n),n.mode=20,6===e){h>>>=2,u-=2;break t}break;case 2:n.mode=17;break;case 3:t.msg="invalid block type",n.mode=30}h>>>=2,u-=2;break;case 14:for(h>>>=7&u,u-=7&u;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if((65535&h)!=(h>>>16^65535)){t.msg="invalid stored block lengths",n.mode=30;break}if(n.length=65535&h,h=0,u=0,n.mode=15,6===e)break t;case 15:n.mode=16;case 16:if(f=n.length){if(f>s&&(f=s),f>l&&(f=l),0===f)break t;br.arraySet(i,r,o,f,a),s-=f,o+=f,l-=f,a+=f,n.length-=f;break}n.mode=12;break;case 17:for(;u<14;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(n.nlen=257+(31&h),h>>>=5,u-=5,n.ndist=1+(31&h),h>>>=5,u-=5,n.ncode=4+(15&h),h>>>=4,u-=4,n.nlen>286||n.ndist>30){t.msg="too many length or distance symbols",n.mode=30;break}n.have=0,n.mode=18;case 18:for(;n.have<n.ncode;){for(;u<3;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.lens[P[n.have++]]=7&h,h>>>=3,u-=3}for(;n.have<19;)n.lens[P[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,S={bits:n.lenbits},F=qi(0,n.lens,0,19,n.lencode,0,n.work,S),n.lenbits=S.bits,F){t.msg="invalid code lengths set",n.mode=30;break}n.have=0,n.mode=19;case 19:for(;n.have<n.nlen+n.ndist;){for(;y=(A=n.lencode[h&(1<<n.lenbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(m<16)h>>>=v,u-=v,n.lens[n.have++]=m;else{if(16===m){for(C=v+2;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h>>>=v,u-=v,0===n.have){t.msg="invalid bit length repeat",n.mode=30;break}k=n.lens[n.have-1],f=3+(3&h),h>>>=2,u-=2}else if(17===m){for(C=v+3;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}u-=v,k=0,f=3+(7&(h>>>=v)),h>>>=3,u-=3}else{for(C=v+7;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}u-=v,k=0,f=11+(127&(h>>>=v)),h>>>=7,u-=7}if(n.have+f>n.nlen+n.ndist){t.msg="invalid bit length repeat",n.mode=30;break}for(;f--;)n.lens[n.have++]=k}}if(30===n.mode)break;if(0===n.lens[256]){t.msg="invalid code -- missing end-of-block",n.mode=30;break}if(n.lenbits=9,S={bits:n.lenbits},F=qi(1,n.lens,0,n.nlen,n.lencode,0,n.work,S),n.lenbits=S.bits,F){t.msg="invalid literal/lengths set",n.mode=30;break}if(n.distbits=6,n.distcode=n.distdyn,S={bits:n.distbits},F=qi(2,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,S),n.distbits=S.bits,F){t.msg="invalid distances set",n.mode=30;break}if(n.mode=20,6===e)break t;case 20:n.mode=21;case 21:if(s>=6&&l>=258){t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,Mi(t,d),a=t.next_out,i=t.output,l=t.avail_out,o=t.next_in,r=t.input,s=t.avail_in,h=n.hold,u=n.bits,12===n.mode&&(n.back=-1);break}for(n.back=0;y=(A=n.lencode[h&(1<<n.lenbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(y&&0==(240&y)){for(b=v,w=y,x=m;y=(A=n.lencode[x+((h&(1<<b+w)-1)>>b)])>>>16&255,m=65535&A,!(b+(v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}h>>>=b,u-=b,n.back+=b}if(h>>>=v,u-=v,n.back+=v,n.length=m,0===y){n.mode=26;break}if(32&y){n.back=-1,n.mode=12;break}if(64&y){t.msg="invalid literal/length code",n.mode=30;break}n.extra=15&y,n.mode=22;case 22:if(n.extra){for(C=n.extra;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.length+=h&(1<<n.extra)-1,h>>>=n.extra,u-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=23;case 23:for(;y=(A=n.distcode[h&(1<<n.distbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(0==(240&y)){for(b=v,w=y,x=m;y=(A=n.distcode[x+((h&(1<<b+w)-1)>>b)])>>>16&255,m=65535&A,!(b+(v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}h>>>=b,u-=b,n.back+=b}if(h>>>=v,u-=v,n.back+=v,64&y){t.msg="invalid distance code",n.mode=30;break}n.offset=m,n.extra=15&y,n.mode=24;case 24:if(n.extra){for(C=n.extra;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.offset+=h&(1<<n.extra)-1,h>>>=n.extra,u-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){t.msg="invalid distance too far back",n.mode=30;break}n.mode=25;case 25:if(0===l)break t;if(f=d-l,n.offset>f){if((f=n.offset-f)>n.whave&&n.sane){t.msg="invalid distance too far back",n.mode=30;break}f>n.wnext?(f-=n.wnext,p=n.wsize-f):p=n.wnext-f,f>n.length&&(f=n.length),g=n.window}else g=i,p=a-n.offset,f=n.length;f>l&&(f=l),l-=f,n.length-=f;do{i[a++]=g[p++]}while(--f);0===n.length&&(n.mode=21);break;case 26:if(0===l)break t;i[a++]=n.length,l--,n.mode=21;break;case 27:if(n.wrap){for(;u<32;){if(0===s)break t;s--,h|=r[o++]<<u,u+=8}if(d-=l,t.total_out+=d,n.total+=d,d&&(t.adler=n.check=n.flags?ni(n.check,i,d,a-d):$r(n.check,i,d,a-d)),d=l,(n.flags?h:Li(h))!==n.check){t.msg="incorrect data check",n.mode=30;break}h=0,u=0}n.mode=28;case 28:if(n.wrap&&n.flags){for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h!==(4294967295&n.total)){t.msg="incorrect length check",n.mode=30;break}h=0,u=0}n.mode=29;case 29:F=1;break t;case 30:F=-3;break t;case 31:return-4;case 32:default:return-2}return t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,(n.wsize||d!==t.avail_out&&n.mode<30&&(n.mode<27||4!==e))&&$i(t,t.output,t.next_out,d-t.avail_out),c-=t.avail_in,d-=t.avail_out,t.total_in+=c,t.total_out+=d,n.total+=d,n.wrap&&d&&(t.adler=n.check=n.flags?ni(n.check,i,d,t.next_out-d):$r(n.check,i,d,t.next_out-d)),t.data_type=n.bits+(n.last?64:0)+(12===n.mode?128:0)+(20===n.mode||15===n.mode?256:0),(0===c&&0===d||4===e)&&0===F&&(F=-5),F},inflateEnd:function(t){if(!t||!t.state)return-2;var e=t.state;return e.window&&(e.window=null),t.state=null,0},inflateGetHeader:function(t,e){var n;return t&&t.state?0==(2&(n=t.state).wrap)?-2:(n.head=e,e.done=!1,0):-2},inflateSetDictionary:function(t,e){var n,r=e.length;return t&&t.state?0!==(n=t.state).wrap&&11!==n.mode?-2:11===n.mode&&$r(1,e,r,0)!==n.check?-3:$i(t,e,r,r)?(n.mode=31,-4):(n.havedict=1,0):-2},inflateInfo:"pako inflate (from Nodeca project)"},eo={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8};var no=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1},ro=Object.prototype.toString;function io(t){if(!(this instanceof io))return new io(t);this.options=br.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,0===e.windowBits&&(e.windowBits=-15)),!(e.windowBits>=0&&e.windowBits<16)||t&&t.windowBits||(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&0==(15&e.windowBits)&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Di,this.strm.avail_out=0;var n=to.inflateInit2(this.strm,e.windowBits);if(n!==eo.Z_OK)throw new Error(ri[n]);if(this.header=new no,to.inflateGetHeader(this.strm,this.header),e.dictionary&&("string"==typeof e.dictionary?e.dictionary=Ti(e.dictionary):"[object ArrayBuffer]"===ro.call(e.dictionary)&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(n=to.inflateSetDictionary(this.strm,e.dictionary))!==eo.Z_OK))throw new Error(ri[n])}function oo(t,e){var n=new io(e);if(n.push(t,!0),n.err)throw n.msg||ri[n.err];return n.result}io.prototype.push=function(t,e){var n,r,i,o,a,s=this.strm,l=this.options.chunkSize,h=this.options.dictionary,u=!1;if(this.ended)return!1;r=e===~~e?e:!0===e?eo.Z_FINISH:eo.Z_NO_FLUSH,"string"==typeof t?s.input=zi(t):"[object ArrayBuffer]"===ro.call(t)?s.input=new Uint8Array(t):s.input=t,s.next_in=0,s.avail_in=s.input.length;do{if(0===s.avail_out&&(s.output=new br.Buf8(l),s.next_out=0,s.avail_out=l),(n=to.inflate(s,eo.Z_NO_FLUSH))===eo.Z_NEED_DICT&&h&&(n=to.inflateSetDictionary(this.strm,h)),n===eo.Z_BUF_ERROR&&!0===u&&(n=eo.Z_OK,u=!1),n!==eo.Z_STREAM_END&&n!==eo.Z_OK)return this.onEnd(n),this.ended=!0,!1;s.next_out&&(0!==s.avail_out&&n!==eo.Z_STREAM_END&&(0!==s.avail_in||r!==eo.Z_FINISH&&r!==eo.Z_SYNC_FLUSH)||("string"===this.options.to?(i=Oi(s.output,s.next_out),o=s.next_out-i,a=Ri(s.output,i),s.next_out=o,s.avail_out=l-o,o&&br.arraySet(s.output,s.output,i,o,0),this.onData(a)):this.onData(br.shrinkBuf(s.output,s.next_out)))),0===s.avail_in&&0===s.avail_out&&(u=!0)}while((s.avail_in>0||0===s.avail_out)&&n!==eo.Z_STREAM_END);return n===eo.Z_STREAM_END&&(r=eo.Z_FINISH),r===eo.Z_FINISH?(n=to.inflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===eo.Z_OK):r!==eo.Z_SYNC_FLUSH||(this.onEnd(eo.Z_OK),s.avail_out=0,!0)},io.prototype.onData=function(t){this.chunks.push(t)},io.prototype.onEnd=function(t){t===eo.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=br.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var ao={Inflate:io,inflate:oo,inflateRaw:function(t,e){return(e=e||{}).raw=!0,oo(t,e)},ungzip:oo},so={};(0,br.assign)(so,ji,ao,eo);var lo=so,ho=function(){function t(t,e){this.major=String(t),this.minor=String(e)}return t.prototype.toString=function(){var t=b(129);return"%PDF-"+this.major+"."+this.minor+"\n%"+t+t+t+t},t.prototype.sizeInBytes=function(){return 12+this.major.length+this.minor.length},t.prototype.copyBytesInto=function(t,e){var n=e;return t[e++]=mr.Percent,t[e++]=mr.P,t[e++]=mr.D,t[e++]=mr.F,t[e++]=mr.Dash,e+=k(this.major,t,e),t[e++]=mr.Period,e+=k(this.minor,t,e),t[e++]=mr.Newline,t[e++]=mr.Percent,t[e++]=129,t[e++]=129,t[e++]=129,t[e++]=129,e-n},t.forVersion=function(e,n){return new t(e,n)},t}(),uo=function(){function t(){}return t.prototype.clone=function(t){throw new Kn(this.constructor.name,"clone")},t.prototype.toString=function(){throw new Kn(this.constructor.name,"toString")},t.prototype.sizeInBytes=function(){throw new Kn(this.constructor.name,"sizeInBytes")},t.prototype.copyBytesInto=function(t,e){throw new Kn(this.constructor.name,"copyBytesInto")},t}(),co=function(t){function e(e){var n=t.call(this)||this;return n.numberValue=e,n.stringValue=ht(e),n}return n(e,t),e.prototype.asNumber=function(){return this.numberValue},e.prototype.value=function(){return this.numberValue},e.prototype.clone=function(){return e.of(this.numberValue)},e.prototype.toString=function(){return this.stringValue},e.prototype.sizeInBytes=function(){return this.stringValue.length},e.prototype.copyBytesInto=function(t,e){return e+=k(this.stringValue,t,e),this.stringValue.length},e.of=function(t){return new e(t)},e}(uo),fo=function(t){function e(e){var n=t.call(this)||this;return n.array=[],n.context=e,n}return n(e,t),e.prototype.size=function(){return this.array.length},e.prototype.push=function(t){this.array.push(t)},e.prototype.insert=function(t,e){this.array.splice(t,0,e)},e.prototype.indexOf=function(t){var e=this.array.indexOf(t);return-1===e?void 0:e},e.prototype.remove=function(t){this.array.splice(t,1)},e.prototype.set=function(t,e){this.array[t]=e},e.prototype.get=function(t){return this.array[t]},e.prototype.lookupMaybe=function(t){for(var e,n=[],r=1;r<arguments.length;r++)n[r-1]=arguments[r];return(e=this.context).lookupMaybe.apply(e,a([this.get(t)],n))},e.prototype.lookup=function(t){for(var e,n=[],r=1;r<arguments.length;r++)n[r-1]=arguments[r];return(e=this.context).lookup.apply(e,a([this.get(t)],n))},e.prototype.asRectangle=function(){if(4!==this.size())throw new $n(this.size());var t=this.lookup(0,co).asNumber(),e=this.lookup(1,co).asNumber();return{x:t,y:e,width:this.lookup(2,co).asNumber()-t,height:this.lookup(3,co).asNumber()-e}},e.prototype.asArray=function(){return this.array.slice()},e.prototype.clone=function(t){for(var n=e.withContext(t||this.context),r=0,i=this.size();r<i;r++)n.push(this.array[r]);return n},e.prototype.toString=function(){for(var t="[ ",e=0,n=this.size();e<n;e++)t+=this.get(e).toString(),t+=" ";return t+="]"},e.prototype.sizeInBytes=function(){for(var t=3,e=0,n=this.size();e<n;e++)t+=this.get(e).sizeInBytes()+1;return t},e.prototype.copyBytesInto=function(t,e){var n=e;t[e++]=mr.LeftSquareBracket,t[e++]=mr.Space;for(var r=0,i=this.size();r<i;r++)e+=this.get(r).copyBytesInto(t,e),t[e++]=mr.Space;return t[e++]=mr.RightSquareBracket,e-n},e.prototype.scalePDFNumbers=function(t,e){for(var n=0,r=this.size();n<r;n++){var i=this.lookup(n);if(i instanceof co){var o=n%2==0?t:e;this.set(n,co.of(i.asNumber()*o))}}},e.withContext=function(t){return new e(t)},e}(uo),po={},go=function(t){function e(e,n){var r=this;if(e!==po)throw new Gn("PDFBool");return(r=t.call(this)||this).value=n,r}return n(e,t),e.prototype.asBoolean=function(){return this.value},e.prototype.clone=function(){return this},e.prototype.toString=function(){return String(this.value)},e.prototype.sizeInBytes=function(){return this.value?4:5},e.prototype.copyBytesInto=function(t,e){return this.value?(t[e++]=mr.t,t[e++]=mr.r,t[e++]=mr.u,t[e++]=mr.e,4):(t[e++]=mr.f,t[e++]=mr.a,t[e++]=mr.l,t[e++]=mr.s,t[e++]=mr.e,5)},e.True=new e(po,!0),e.False=new e(po,!1),e}(uo),vo=new Uint8Array(256);vo[mr.LeftParen]=1,vo[mr.RightParen]=1,vo[mr.LessThan]=1,vo[mr.GreaterThan]=1,vo[mr.LeftSquareBracket]=1,vo[mr.RightSquareBracket]=1,vo[mr.LeftCurly]=1,vo[mr.RightCurly]=1,vo[mr.ForwardSlash]=1,vo[mr.Percent]=1;var yo=new Uint8Array(256);yo[mr.Null]=1,yo[mr.Tab]=1,yo[mr.Newline]=1,yo[mr.FormFeed]=1,yo[mr.CarriageReturn]=1,yo[mr.Space]=1;for(var mo=new Uint8Array(256),bo=0;bo<256;bo++)mo[bo]=yo[bo]||vo[bo]?1:0;mo[mr.Hash]=1;var wo,xo={},ko=new Map,Fo=function(t){function e(e,n){var r=this;if(e!==xo)throw new Gn("PDFName");r=t.call(this)||this;for(var i,o="/",a=0,s=n.length;a<s;a++){var l=n[a],h=g(l);o+=(i=h)>=mr.ExclamationPoint&&i<=mr.Tilde&&!mo[i]?l:"#"+m(h)}return r.encodedName=o,r}return n(e,t),e.prototype.asBytes=function(){for(var t=[],e="",n=!1,r=function(e){void 0!==e&&t.push(e),n=!1},i=1,o=this.encodedName.length;i<o;i++){var a=this.encodedName[i],s=g(a),l=this.encodedName[i+1];n?s>=mr.Zero&&s<=mr.Nine||s>=mr.a&&s<=mr.f||s>=mr.A&&s<=mr.F?2!==(e+=a).length&&(l>="0"&&l<="9"||l>="a"&&l<="f"||l>="A"&&l<="F")||(r(parseInt(e,16)),e=""):r(s):s===mr.Hash?n=!0:r(s)}return new Uint8Array(t)},e.prototype.decodeText=function(){var t=this.asBytes();return String.fromCharCode.apply(String,Array.from(t))},e.prototype.asString=function(){return this.encodedName},e.prototype.value=function(){return this.encodedName},e.prototype.clone=function(){return this},e.prototype.toString=function(){return this.encodedName},e.prototype.sizeInBytes=function(){return this.encodedName.length},e.prototype.copyBytesInto=function(t,e){return e+=k(this.encodedName,t,e),this.encodedName.length},e.of=function(t){var n=function(t){return t.replace(/#([\dABCDEF]{2})/g,(function(t,e){return w(e)}))}(t),r=ko.get(n);return r||(r=new e(xo,n),ko.set(n,r)),r},e.Length=e.of("Length"),e.FlateDecode=e.of("FlateDecode"),e.Resources=e.of("Resources"),e.Font=e.of("Font"),e.XObject=e.of("XObject"),e.ExtGState=e.of("ExtGState"),e.Contents=e.of("Contents"),e.Type=e.of("Type"),e.Parent=e.of("Parent"),e.MediaBox=e.of("MediaBox"),e.Page=e.of("Page"),e.Annots=e.of("Annots"),e.TrimBox=e.of("TrimBox"),e.ArtBox=e.of("ArtBox"),e.BleedBox=e.of("BleedBox"),e.CropBox=e.of("CropBox"),e.Rotate=e.of("Rotate"),e.Title=e.of("Title"),e.Author=e.of("Author"),e.Subject=e.of("Subject"),e.Creator=e.of("Creator"),e.Keywords=e.of("Keywords"),e.Producer=e.of("Producer"),e.CreationDate=e.of("CreationDate"),e.ModDate=e.of("ModDate"),e}(uo),So=new(function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.asNull=function(){return null},e.prototype.clone=function(){return this},e.prototype.toString=function(){return"null"},e.prototype.sizeInBytes=function(){return 4},e.prototype.copyBytesInto=function(t,e){return t[e++]=mr.n,t[e++]=mr.u,t[e++]=mr.l,t[e++]=mr.l,4},e}(uo)),Co=function(t){function e(e,n){var r=t.call(this)||this;return r.dict=e,r.context=n,r}return n(e,t),e.prototype.keys=function(){return Array.from(this.dict.keys())},e.prototype.values=function(){return Array.from(this.dict.values())},e.prototype.entries=function(){return Array.from(this.dict.entries())},e.prototype.set=function(t,e){this.dict.set(t,e)},e.prototype.get=function(t,e){void 0===e&&(e=!1);var n=this.dict.get(t);if(n!==So||e)return n},e.prototype.has=function(t){var e=this.dict.get(t);return void 0!==e&&e!==So},e.prototype.lookupMaybe=function(t){for(var e,n=[],r=1;r<arguments.length;r++)n[r-1]=arguments[r];var i=n.includes(So),o=(e=this.context).lookupMaybe.apply(e,a([this.get(t,i)],n));if(o!==So||i)return o},e.prototype.lookup=function(t){for(var e,n=[],r=1;r<arguments.length;r++)n[r-1]=arguments[r];var i=n.includes(So),o=(e=this.context).lookup.apply(e,a([this.get(t,i)],n));if(o!==So||i)return o},e.prototype.delete=function(t){return this.dict.delete(t)},e.prototype.asMap=function(){return new Map(this.dict)},e.prototype.uniqueKey=function(t){void 0===t&&(t="");for(var e=this.keys(),n=Fo.of(this.context.addRandomSuffix(t,10));e.includes(n);)n=Fo.of(this.context.addRandomSuffix(t,10));return n},e.prototype.clone=function(t){for(var n=e.withContext(t||this.context),r=this.entries(),i=0,o=r.length;i<o;i++){var a=r[i],s=a[0],l=a[1];n.set(s,l)}return n},e.prototype.toString=function(){for(var t="<<\n",e=this.entries(),n=0,r=e.length;n<r;n++){var i=e[n],o=i[0],a=i[1];t+=o.toString()+" "+a.toString()+"\n"}return t+=">>"},e.prototype.sizeInBytes=function(){for(var t=5,e=this.entries(),n=0,r=e.length;n<r;n++){var i=e[n],o=i[0],a=i[1];t+=o.sizeInBytes()+a.sizeInBytes()+2}return t},e.prototype.copyBytesInto=function(t,e){var n=e;t[e++]=mr.LessThan,t[e++]=mr.LessThan,t[e++]=mr.Newline;for(var r=this.entries(),i=0,o=r.length;i<o;i++){var a=r[i],s=a[0],l=a[1];e+=s.copyBytesInto(t,e),t[e++]=mr.Space,e+=l.copyBytesInto(t,e),t[e++]=mr.Newline}return t[e++]=mr.GreaterThan,t[e++]=mr.GreaterThan,e-n},e.withContext=function(t){return new e(new Map,t)},e.fromMapWithContext=function(t,n){return new e(t,n)},e}(uo),Ao=function(t){function e(e){var n=t.call(this)||this;return n.dict=e,n}return n(e,t),e.prototype.clone=function(t){throw new Kn(this.constructor.name,"clone")},e.prototype.getContentsString=function(){throw new Kn(this.constructor.name,"getContentsString")},e.prototype.getContents=function(){throw new Kn(this.constructor.name,"getContents")},e.prototype.getContentsSize=function(){throw new Kn(this.constructor.name,"getContentsSize")},e.prototype.updateDict=function(){var t=this.getContentsSize();this.dict.set(Fo.Length,co.of(t))},e.prototype.sizeInBytes=function(){return this.updateDict(),this.dict.sizeInBytes()+this.getContentsSize()+18},e.prototype.toString=function(){this.updateDict();var t=this.dict.toString();return t+="\nstream\n",t+=this.getContentsString(),t+="\nendstream"},e.prototype.copyBytesInto=function(t,e){this.updateDict();var n=e;e+=this.dict.copyBytesInto(t,e),t[e++]=mr.Newline,t[e++]=mr.s,t[e++]=mr.t,t[e++]=mr.r,t[e++]=mr.e,t[e++]=mr.a,t[e++]=mr.m,t[e++]=mr.Newline;for(var r=this.getContents(),i=0,o=r.length;i<o;i++)t[e++]=r[i];return t[e++]=mr.Newline,t[e++]=mr.e,t[e++]=mr.n,t[e++]=mr.d,t[e++]=mr.s,t[e++]=mr.t,t[e++]=mr.r,t[e++]=mr.e,t[e++]=mr.a,t[e++]=mr.m,e-n},e}(uo),To=function(t){function e(e,n){var r=t.call(this,e)||this;return r.contents=n,r}return n(e,t),e.prototype.asUint8Array=function(){return this.contents.slice()},e.prototype.clone=function(t){return e.of(this.dict.clone(t),this.contents.slice())},e.prototype.getContentsString=function(){return U(this.contents)},e.prototype.getContents=function(){return this.contents},e.prototype.getContentsSize=function(){return this.contents.length},e.of=function(t,n){return new e(t,n)},e}(Ao),Po={},zo=new Map,Ro=function(t){function e(e,n,r){var i=this;if(e!==Po)throw new Gn("PDFRef");return(i=t.call(this)||this).objectNumber=n,i.generationNumber=r,i.tag=n+" "+r+" R",i}return n(e,t),e.prototype.clone=function(){return this},e.prototype.toString=function(){return this.tag},e.prototype.sizeInBytes=function(){return this.tag.length},e.prototype.copyBytesInto=function(t,e){return e+=k(this.tag,t,e),this.tag.length},e.of=function(t,n){void 0===n&&(n=0);var r=t+" "+n+" R",i=zo.get(r);return i||(i=new e(Po,t,n),zo.set(r,i)),i},e}(uo),Oo=function(){function t(t,e){this.name=t,this.args=e||[]}return t.prototype.clone=function(e){for(var n=new Array(this.args.length),r=0,i=n.length;r<i;r++){var o=this.args[r];n[r]=o instanceof uo?o.clone(e):o}return t.of(this.name,n)},t.prototype.toString=function(){for(var t="",e=0,n=this.args.length;e<n;e++)t+=String(this.args[e])+" ";return t+=this.name},t.prototype.sizeInBytes=function(){for(var t=0,e=0,n=this.args.length;e<n;e++){var r=this.args[e];t+=(r instanceof uo?r.sizeInBytes():r.length)+1}return t+=this.name.length},t.prototype.copyBytesInto=function(t,e){for(var n=e,r=0,i=this.args.length;r<i;r++){var o=this.args[r];e+=o instanceof uo?o.copyBytesInto(t,e):k(o,t,e),t[e++]=mr.Space}return(e+=k(this.name,t,e))-n},t.of=function(e,n){return new t(e,n)},t}();!function(t){t.NonStrokingColor="sc",t.NonStrokingColorN="scn",t.NonStrokingColorRgb="rg",t.NonStrokingColorGray="g",t.NonStrokingColorCmyk="k",t.NonStrokingColorspace="cs",t.StrokingColor="SC",t.StrokingColorN="SCN",t.StrokingColorRgb="RG",t.StrokingColorGray="G",t.StrokingColorCmyk="K",t.StrokingColorspace="CS",t.BeginMarkedContentSequence="BDC",t.BeginMarkedContent="BMC",t.EndMarkedContent="EMC",t.MarkedContentPointWithProps="DP",t.MarkedContentPoint="MP",t.DrawObject="Do",t.ConcatTransformationMatrix="cm",t.PopGraphicsState="Q",t.PushGraphicsState="q",t.SetFlatness="i",t.SetGraphicsStateParams="gs",t.SetLineCapStyle="J",t.SetLineDashPattern="d",t.SetLineJoinStyle="j",t.SetLineMiterLimit="M",t.SetLineWidth="w",t.SetTextMatrix="Tm",t.SetRenderingIntent="ri",t.AppendRectangle="re",t.BeginInlineImage="BI",t.BeginInlineImageData="ID",t.EndInlineImage="EI",t.ClipEvenOdd="W*",t.ClipNonZero="W",t.CloseAndStroke="s",t.CloseFillEvenOddAndStroke="b*",t.CloseFillNonZeroAndStroke="b",t.ClosePath="h",t.AppendBezierCurve="c",t.CurveToReplicateFinalPoint="y",t.CurveToReplicateInitialPoint="v",t.EndPath="n",t.FillEvenOddAndStroke="B*",t.FillEvenOdd="f*",t.FillNonZeroAndStroke="B",t.FillNonZero="f",t.LegacyFillNonZero="F",t.LineTo="l",t.MoveTo="m",t.ShadingFill="sh",t.StrokePath="S",t.BeginText="BT",t.EndText="ET",t.MoveText="Td",t.MoveTextSetLeading="TD",t.NextLine="T*",t.SetCharacterSpacing="Tc",t.SetFontAndSize="Tf",t.SetTextHorizontalScaling="Tz",t.SetTextLineHeight="TL",t.SetTextRenderingMode="Tr",t.SetTextRise="Ts",t.SetWordSpacing="Tw",t.ShowText="Tj",t.ShowTextAdjusted="TJ",t.ShowTextLine="'",t.ShowTextLineAndSpace='"',t.Type3D0="d0",t.Type3D1="d1",t.BeginCompatibilitySection="BX",t.EndCompatibilitySection="EX"}(wo||(wo={}));var Do,Bo=wo,No=function(t){function e(e,n){var r=t.call(this,e)||this;return r.computeContents=function(){var t=r.getUnencodedContents();return r.encode?lo.deflate(t):t},r.encode=n,n&&e.set(Fo.of("Filter"),Fo.of("FlateDecode")),r.contentsCache=Ln.populatedBy(r.computeContents),r}return n(e,t),e.prototype.getContents=function(){return this.contentsCache.access()},e.prototype.getContentsSize=function(){return this.contentsCache.access().length},e.prototype.getUnencodedContents=function(){throw new Kn(this.constructor.name,"getUnencodedContents")},e}(Ao),Eo=function(t){function e(e,n,r){void 0===r&&(r=!0);var i=t.call(this,e,r)||this;return i.operators=n,i}return n(e,t),e.prototype.push=function(){for(var t,e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];(t=this.operators).push.apply(t,e)},e.prototype.clone=function(t){for(var n=new Array(this.operators.length),r=0,i=this.operators.length;r<i;r++)n[r]=this.operators[r].clone(t);var o=this.dict,a=this.encode;return e.of(o.clone(t),n,a)},e.prototype.getContentsString=function(){for(var t="",e=0,n=this.operators.length;e<n;e++)t+=this.operators[e]+"\n";return t},e.prototype.getUnencodedContents=function(){for(var t=new Uint8Array(this.getUnencodedContentsSize()),e=0,n=0,r=this.operators.length;n<r;n++)e+=this.operators[n].copyBytesInto(t,e),t[e++]=mr.Newline;return t},e.prototype.getUnencodedContentsSize=function(){for(var t=0,e=0,n=this.operators.length;e<n;e++)t+=this.operators[e].sizeInBytes()+1;return t},e.of=function(t,n,r){return void 0===r&&(r=!0),new e(t,n,r)},e}(No),jo=function(){function t(t){this.seed=t}return t.prototype.nextInt=function(){var t=1e4*Math.sin(this.seed++);return t-Math.floor(t)},t.withSeed=function(e){return new t(e)},t}(),Mo=function(t,e){var n=t[0],r=e[0];return n.objectNumber-r.objectNumber},Io=function(){function t(){this.largestObjectNumber=0,this.header=ho.forVersion(1,7),this.trailerInfo={},this.indirectObjects=new Map,this.rng=jo.withSeed(1)}return t.prototype.assign=function(t,e){this.indirectObjects.set(t,e),t.objectNumber>this.largestObjectNumber&&(this.largestObjectNumber=t.objectNumber)},t.prototype.nextRef=function(){return this.largestObjectNumber+=1,Ro.of(this.largestObjectNumber)},t.prototype.register=function(t){var e=this.nextRef();return this.assign(e,t),e},t.prototype.delete=function(t){return this.indirectObjects.delete(t)},t.prototype.lookupMaybe=function(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=e.includes(So),i=t instanceof Ro?this.indirectObjects.get(t):t;if(i&&(i!==So||r)){for(var o=0,a=e.length;o<a;o++){var s=e[o];if(s===So){if(i===So)return i}else if(i instanceof s)return i}throw new Hn(e,i)}},t.prototype.lookup=function(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=t instanceof Ro?this.indirectObjects.get(t):t;if(0===e.length)return r;for(var i=0,o=e.length;i<o;i++){var a=e[i];if(a===So){if(r===So)return r}else if(r instanceof a)return r}throw new Hn(e,r)},t.prototype.getObjectRef=function(t){for(var e=Array.from(this.indirectObjects.entries()),n=0,r=e.length;n<r;n++){var i=e[n],o=i[0];if(i[1]===t)return o}},t.prototype.enumerateIndirectObjects=function(){return Array.from(this.indirectObjects.entries()).sort(Mo)},t.prototype.obj=function(t){if(t instanceof uo)return t;if(null==t)return So;if("string"==typeof t)return Fo.of(t);if("number"==typeof t)return co.of(t);if("boolean"==typeof t)return t?go.True:go.False;if(Array.isArray(t)){for(var e=fo.withContext(this),n=0,r=t.length;n<r;n++)e.push(this.obj(t[n]));return e}var i=Co.withContext(this),o=Object.keys(t);for(n=0,r=o.length;n<r;n++){var a=o[n],s=t[a];void 0!==s&&i.set(Fo.of(a),this.obj(s))}return i},t.prototype.stream=function(t,e){return void 0===e&&(e={}),To.of(this.obj(e),j(t))},t.prototype.flateStream=function(t,e){return void 0===e&&(e={}),this.stream(lo.deflate(j(t)),r(r({},e),{Filter:"FlateDecode"}))},t.prototype.contentStream=function(t,e){return void 0===e&&(e={}),Eo.of(this.obj(e),t)},t.prototype.formXObject=function(t,e){return void 0===e&&(e={}),this.contentStream(t,r(r({BBox:this.obj([0,0,0,0]),Matrix:this.obj([1,0,0,1,0,0])},e),{Type:"XObject",Subtype:"Form"}))},t.prototype.getPushGraphicsStateContentStream=function(){if(this.pushGraphicsStateContentStreamRef)return this.pushGraphicsStateContentStreamRef;var t=this.obj({}),e=Oo.of(Bo.PushGraphicsState),n=Eo.of(t,[e]);return this.pushGraphicsStateContentStreamRef=this.register(n),this.pushGraphicsStateContentStreamRef},t.prototype.getPopGraphicsStateContentStream=function(){if(this.popGraphicsStateContentStreamRef)return this.popGraphicsStateContentStreamRef;var t=this.obj({}),e=Oo.of(Bo.PopGraphicsState),n=Eo.of(t,[e]);return this.popGraphicsStateContentStreamRef=this.register(n),this.popGraphicsStateContentStreamRef},t.prototype.addRandomSuffix=function(t,e){return void 0===e&&(e=4),t+"-"+Math.floor(this.rng.nextInt()*Math.pow(10,e))},t.create=function(){return new t},t}(),Uo=function(t){function e(e,n,r){void 0===r&&(r=!0);var i=t.call(this,e,n)||this;return i.normalized=!1,i.autoNormalizeCTM=r,i}return n(e,t),e.prototype.clone=function(t){for(var n=e.fromMapWithContext(new Map,t||this.context,this.autoNormalizeCTM),r=this.entries(),i=0,o=r.length;i<o;i++){var a=r[i],s=a[0],l=a[1];n.set(s,l)}return n},e.prototype.Parent=function(){return this.lookupMaybe(Fo.Parent,Co)},e.prototype.Contents=function(){return this.lookup(Fo.of("Contents"))},e.prototype.Annots=function(){return this.lookupMaybe(Fo.Annots,fo)},e.prototype.BleedBox=function(){return this.lookupMaybe(Fo.BleedBox,fo)},e.prototype.TrimBox=function(){return this.lookupMaybe(Fo.TrimBox,fo)},e.prototype.ArtBox=function(){return this.lookupMaybe(Fo.ArtBox,fo)},e.prototype.Resources=function(){var t=this.getInheritableAttribute(Fo.Resources);return this.context.lookupMaybe(t,Co)},e.prototype.MediaBox=function(){var t=this.getInheritableAttribute(Fo.MediaBox);return this.context.lookup(t,fo)},e.prototype.CropBox=function(){var t=this.getInheritableAttribute(Fo.CropBox);return this.context.lookupMaybe(t,fo)},e.prototype.Rotate=function(){var t=this.getInheritableAttribute(Fo.Rotate);return this.context.lookupMaybe(t,co)},e.prototype.getInheritableAttribute=function(t){var e;return this.ascend((function(n){e||(e=n.get(t))})),e},e.prototype.setParent=function(t){this.set(Fo.Parent,t)},e.prototype.addContentStream=function(t){var e=this.normalizedEntries().Contents||this.context.obj([]);this.set(Fo.Contents,e),e.push(t)},e.prototype.wrapContentStreams=function(t,e){var n=this.Contents();return n instanceof fo&&(n.insert(0,t),n.push(e),!0)},e.prototype.addAnnot=function(t){this.normalizedEntries().Annots.push(t)},e.prototype.removeAnnot=function(t){var e=this.normalizedEntries().Annots,n=e.indexOf(t);void 0!==n&&e.remove(n)},e.prototype.setFontDictionary=function(t,e){this.normalizedEntries().Font.set(t,e)},e.prototype.newFontDictionaryKey=function(t){return this.normalizedEntries().Font.uniqueKey(t)},e.prototype.newFontDictionary=function(t,e){var n=this.newFontDictionaryKey(t);return this.setFontDictionary(n,e),n},e.prototype.setXObject=function(t,e){this.normalizedEntries().XObject.set(t,e)},e.prototype.newXObjectKey=function(t){return this.normalizedEntries().XObject.uniqueKey(t)},e.prototype.newXObject=function(t,e){var n=this.newXObjectKey(t);return this.setXObject(n,e),n},e.prototype.setExtGState=function(t,e){this.normalizedEntries().ExtGState.set(t,e)},e.prototype.newExtGStateKey=function(t){return this.normalizedEntries().ExtGState.uniqueKey(t)},e.prototype.newExtGState=function(t,e){var n=this.newExtGStateKey(t);return this.setExtGState(n,e),n},e.prototype.ascend=function(t){t(this);var e=this.Parent();e&&e.ascend(t)},e.prototype.normalize=function(){if(!this.normalized){var t=this.context,e=this.get(Fo.Contents);this.context.lookup(e)instanceof Ao&&this.set(Fo.Contents,t.obj([e])),this.autoNormalizeCTM&&this.wrapContentStreams(this.context.getPushGraphicsStateContentStream(),this.context.getPopGraphicsStateContentStream());var n=this.getInheritableAttribute(Fo.Resources),r=t.lookupMaybe(n,Co)||t.obj({});this.set(Fo.Resources,r);var i=r.lookupMaybe(Fo.Font,Co)||t.obj({});r.set(Fo.Font,i);var o=r.lookupMaybe(Fo.XObject,Co)||t.obj({});r.set(Fo.XObject,o);var a=r.lookupMaybe(Fo.ExtGState,Co)||t.obj({});r.set(Fo.ExtGState,a);var s=this.Annots()||t.obj([]);this.set(Fo.Annots,s),this.normalized=!0}},e.prototype.normalizedEntries=function(){this.normalize();var t=this.Annots(),e=this.Resources();return{Annots:t,Resources:e,Contents:this.Contents(),Font:e.lookup(Fo.Font,Co),XObject:e.lookup(Fo.XObject,Co),ExtGState:e.lookup(Fo.ExtGState,Co)}},e.InheritableEntries=["Resources","MediaBox","CropBox","Rotate"],e.withContextAndParent=function(t,n){var r=new Map;return r.set(Fo.Type,Fo.Page),r.set(Fo.Parent,n),r.set(Fo.Resources,t.obj({})),r.set(Fo.MediaBox,t.obj([0,0,612,792])),new e(r,t,!1)},e.fromMapWithContext=function(t,n,r){return void 0===r&&(r=!0),new e(t,n,r)},e}(Co),Vo=function(){function t(t,e){var n=this;this.traversedObjects=new Map,this.copy=function(t){return t instanceof Uo?n.copyPDFPage(t):t instanceof Co?n.copyPDFDict(t):t instanceof fo?n.copyPDFArray(t):t instanceof Ao?n.copyPDFStream(t):t instanceof Ro?n.copyPDFIndirectObject(t):t.clone()},this.copyPDFPage=function(t){for(var e=t.clone(),r=Uo.InheritableEntries,i=0,o=r.length;i<o;i++){var a=Fo.of(r[i]),s=e.getInheritableAttribute(a);!e.get(a)&&s&&e.set(a,s)}return e.delete(Fo.of("Parent")),n.copyPDFDict(e)},this.copyPDFDict=function(t){if(n.traversedObjects.has(t))return n.traversedObjects.get(t);var e=t.clone(n.dest);n.traversedObjects.set(t,e);for(var r=t.entries(),i=0,o=r.length;i<o;i++){var a=r[i],s=a[0],l=a[1];e.set(s,n.copy(l))}return e},this.copyPDFArray=function(t){if(n.traversedObjects.has(t))return n.traversedObjects.get(t);var e=t.clone(n.dest);n.traversedObjects.set(t,e);for(var r=0,i=t.size();r<i;r++){var o=t.get(r);e.set(r,n.copy(o))}return e},this.copyPDFStream=function(t){if(n.traversedObjects.has(t))return n.traversedObjects.get(t);var e=t.clone(n.dest);n.traversedObjects.set(t,e);for(var r=t.dict.entries(),i=0,o=r.length;i<o;i++){var a=r[i],s=a[0],l=a[1];e.dict.set(s,n.copy(l))}return e},this.copyPDFIndirectObject=function(t){if(!n.traversedObjects.has(t)){var e=n.dest.nextRef();n.traversedObjects.set(t,e);var r=n.src.lookup(t);if(r){var i=n.copy(r);n.dest.assign(e,i)}}return n.traversedObjects.get(t)},this.src=t,this.dest=e}return t.for=function(e,n){return new t(e,n)},t}(),Wo=function(){function t(t){this.subsections=t?[[t]]:[],this.chunkIdx=0,this.chunkLength=t?1:0}return t.prototype.addEntry=function(t,e){this.append({ref:t,offset:e,deleted:!1})},t.prototype.addDeletedEntry=function(t,e){this.append({ref:t,offset:e,deleted:!0})},t.prototype.toString=function(){for(var t="xref\n",e=0,n=this.subsections.length;e<n;e++){var r=this.subsections[e];t+=r[0].ref.objectNumber+" "+r.length+"\n";for(var i=0,o=r.length;i<o;i++){var a=r[i];t+=x(String(a.offset),10,"0"),t+=" ",t+=x(String(a.ref.generationNumber),5,"0"),t+=" ",t+=a.deleted?"f":"n",t+=" \n"}}return t},t.prototype.sizeInBytes=function(){for(var t=5,e=0,n=this.subsections.length;e<n;e++){var r=this.subsections[e],i=r.length,o=r[0];t+=2,t+=String(o.ref.objectNumber).length,t+=String(i).length,t+=20*i}return t},t.prototype.copyBytesInto=function(t,e){var n=e;return t[e++]=mr.x,t[e++]=mr.r,t[e++]=mr.e,t[e++]=mr.f,t[e++]=mr.Newline,(e+=this.copySubsectionsIntoBuffer(this.subsections,t,e))-n},t.prototype.copySubsectionsIntoBuffer=function(t,e,n){for(var r=n,i=t.length,o=0;o<i;o++){var a=this.subsections[o],s=String(a[0].ref.objectNumber);n+=k(s,e,n),e[n++]=mr.Space;var l=String(a.length);n+=k(l,e,n),e[n++]=mr.Newline,n+=this.copyEntriesIntoBuffer(a,e,n)}return n-r},t.prototype.copyEntriesIntoBuffer=function(t,e,n){for(var r=t.length,i=0;i<r;i++){var o=t[i],a=x(String(o.offset),10,"0");n+=k(a,e,n),e[n++]=mr.Space;var s=x(String(o.ref.generationNumber),5,"0");n+=k(s,e,n),e[n++]=mr.Space,e[n++]=o.deleted?mr.f:mr.n,e[n++]=mr.Space,e[n++]=mr.Newline}return 20*r},t.prototype.append=function(t){if(0===this.chunkLength)return this.subsections.push([t]),this.chunkIdx=0,void(this.chunkLength=1);var e=this.subsections[this.chunkIdx],n=e[this.chunkLength-1];t.ref.objectNumber-n.ref.objectNumber>1?(this.subsections.push([t]),this.chunkIdx+=1,this.chunkLength=1):(e.push(t),this.chunkLength+=1)},t.create=function(){return new t({ref:Ro.of(0,65535),offset:0,deleted:!0})},t.createEmpty=function(){return new t},t}(),qo=function(){function t(t){this.lastXRefOffset=String(t)}return t.prototype.toString=function(){return"startxref\n"+this.lastXRefOffset+"\n%%EOF"},t.prototype.sizeInBytes=function(){return 16+this.lastXRefOffset.length},t.prototype.copyBytesInto=function(t,e){var n=e;return t[e++]=mr.s,t[e++]=mr.t,t[e++]=mr.a,t[e++]=mr.r,t[e++]=mr.t,t[e++]=mr.x,t[e++]=mr.r,t[e++]=mr.e,t[e++]=mr.f,t[e++]=mr.Newline,e+=k(this.lastXRefOffset,t,e),t[e++]=mr.Newline,t[e++]=mr.Percent,t[e++]=mr.Percent,t[e++]=mr.E,t[e++]=mr.O,t[e++]=mr.F,e-n},t.forLastCrossRefSectionOffset=function(e){return new t(e)},t}(),Lo=function(){function t(t){this.dict=t}return t.prototype.toString=function(){return"trailer\n"+this.dict.toString()},t.prototype.sizeInBytes=function(){return 8+this.dict.sizeInBytes()},t.prototype.copyBytesInto=function(t,e){var n=e;return t[e++]=mr.t,t[e++]=mr.r,t[e++]=mr.a,t[e++]=mr.i,t[e++]=mr.l,t[e++]=mr.e,t[e++]=mr.r,t[e++]=mr.Newline,(e+=this.dict.copyBytesInto(t,e))-n},t.of=function(e){return new t(e)},t}(),Ko=function(t){function e(e,n,r){void 0===r&&(r=!0);var i=t.call(this,e.obj({}),r)||this;return i.objects=n,i.offsets=i.computeObjectOffsets(),i.offsetsString=i.computeOffsetsString(),i.dict.set(Fo.of("Type"),Fo.of("ObjStm")),i.dict.set(Fo.of("N"),co.of(i.objects.length)),i.dict.set(Fo.of("First"),co.of(i.offsetsString.length)),i}return n(e,t),e.prototype.getObjectsCount=function(){return this.objects.length},e.prototype.clone=function(t){return e.withContextAndObjects(t||this.dict.context,this.objects.slice(),this.encode)},e.prototype.getContentsString=function(){for(var t=this.offsetsString,e=0,n=this.objects.length;e<n;e++){t+=this.objects[e][1]+"\n"}return t},e.prototype.getUnencodedContents=function(){for(var t=new Uint8Array(this.getUnencodedContentsSize()),e=k(this.offsetsString,t,0),n=0,r=this.objects.length;n<r;n++){e+=this.objects[n][1].copyBytesInto(t,e),t[e++]=mr.Newline}return t},e.prototype.getUnencodedContentsSize=function(){return this.offsetsString.length+E(this.offsets)[1]+E(this.objects)[1].sizeInBytes()+1},e.prototype.computeOffsetsString=function(){for(var t="",e=0,n=this.offsets.length;e<n;e++){var r=this.offsets[e];t+=r[0]+" "+r[1]+" "}return t},e.prototype.computeObjectOffsets=function(){for(var t=0,e=new Array(this.objects.length),n=0,r=this.objects.length;n<r;n++){var i=this.objects[n],o=i[0],a=i[1];e[n]=[o.objectNumber,t],t+=a.sizeInBytes()+1}return e},e.withContextAndObjects=function(t,n,r){return void 0===r&&(r=!0),new e(t,n,r)},e}(No),Go=function(){function t(t,e){var n=this;this.parsedObjects=0,this.shouldWaitForTick=function(t){return n.parsedObjects+=t,n.parsedObjects%n.objectsPerTick==0},this.context=t,this.objectsPerTick=e}return t.prototype.serializeToBuffer=function(){return i(this,void 0,void 0,(function(){var t,e,n,r,i,a,s,l,h,u,c,d,f,p,g,v,y;return o(this,(function(o){switch(o.label){case 0:return[4,this.computeBufferSize()];case 1:t=o.sent(),e=t.size,n=t.header,r=t.indirectObjects,i=t.xref,a=t.trailerDict,s=t.trailer,l=0,h=new Uint8Array(e),l+=n.copyBytesInto(h,l),h[l++]=mr.Newline,h[l++]=mr.Newline,u=0,c=r.length,o.label=2;case 2:return u<c?(d=r[u],f=d[0],p=d[1],g=String(f.objectNumber),l+=k(g,h,l),h[l++]=mr.Space,v=String(f.generationNumber),l+=k(v,h,l),h[l++]=mr.Space,h[l++]=mr.o,h[l++]=mr.b,h[l++]=mr.j,h[l++]=mr.Newline,l+=p.copyBytesInto(h,l),h[l++]=mr.Newline,h[l++]=mr.e,h[l++]=mr.n,h[l++]=mr.d,h[l++]=mr.o,h[l++]=mr.b,h[l++]=mr.j,h[l++]=mr.Newline,h[l++]=mr.Newline,y=p instanceof Ko?p.getObjectsCount():1,this.shouldWaitForTick(y)?[4,X()]:[3,4]):[3,5];case 3:o.sent(),o.label=4;case 4:return u++,[3,2];case 5:return i&&(l+=i.copyBytesInto(h,l),h[l++]=mr.Newline),a&&(l+=a.copyBytesInto(h,l),h[l++]=mr.Newline,h[l++]=mr.Newline),l+=s.copyBytesInto(h,l),[2,h]}}))}))},t.prototype.computeIndirectObjectSize=function(t){var e=t[0],n=t[1];return e.sizeInBytes()+3+(n.sizeInBytes()+9)},t.prototype.createTrailerDict=function(){return this.context.obj({Size:this.context.largestObjectNumber+1,Root:this.context.trailerInfo.Root,Encrypt:this.context.trailerInfo.Encrypt,Info:this.context.trailerInfo.Info,ID:this.context.trailerInfo.ID})},t.prototype.computeBufferSize=function(){return i(this,void 0,void 0,(function(){var t,e,n,r,i,a,s,l,h,u,c;return o(this,(function(o){switch(o.label){case 0:t=ho.forVersion(1,7),e=t.sizeInBytes()+2,n=Wo.create(),r=this.context.enumerateIndirectObjects(),i=0,a=r.length,o.label=1;case 1:return i<a?(s=r[i],l=s[0],n.addEntry(l,e),e+=this.computeIndirectObjectSize(s),this.shouldWaitForTick(1)?[4,X()]:[3,3]):[3,4];case 2:o.sent(),o.label=3;case 3:return i++,[3,1];case 4:return h=e,e+=n.sizeInBytes()+1,u=Lo.of(this.createTrailerDict()),e+=u.sizeInBytes()+2,c=qo.forLastCrossRefSectionOffset(h),[2,{size:e+=c.sizeInBytes(),header:t,indirectObjects:r,xref:n,trailerDict:u,trailer:c}]}}))}))},t.forContext=function(e,n){return new t(e,n)},t}(),Ho=function(t){function e(e){var n=t.call(this)||this;return n.data=e,n}return n(e,t),e.prototype.clone=function(){return e.of(this.data.slice())},e.prototype.toString=function(){return"PDFInvalidObject("+this.data.length+" bytes)"},e.prototype.sizeInBytes=function(){return this.data.length},e.prototype.copyBytesInto=function(t,e){for(var n=this.data.length,r=0;r<n;r++)t[e++]=this.data[r];return n},e.of=function(t){return new e(t)},e}(uo);!function(t){t[t.Deleted=0]="Deleted",t[t.Uncompressed=1]="Uncompressed",t[t.Compressed=2]="Compressed"}(Do||(Do={}));var _o,Xo=function(t){function e(e,n,r){void 0===r&&(r=!0);var i=t.call(this,e,r)||this;return i.computeIndex=function(){for(var t=[],e=0,n=0,r=i.entries.length;n<r;n++){var o=i.entries[n],a=i.entries[n-1];0===n?t.push(o.ref.objectNumber):o.ref.objectNumber-a.ref.objectNumber>1&&(t.push(e),t.push(o.ref.objectNumber),e=0),e+=1}return t.push(e),t},i.computeEntryTuples=function(){for(var t=new Array(i.entries.length),e=0,n=i.entries.length;e<n;e++){var r=i.entries[e];if(r.type===Do.Deleted){var o=r.type,a=r.nextFreeObjectNumber,s=r.ref;t[e]=[o,a,s.generationNumber]}if(r.type===Do.Uncompressed){o=r.type;var l=r.offset;s=r.ref;t[e]=[o,l,s.generationNumber]}if(r.type===Do.Compressed){o=r.type;var h=r.objectStreamRef,u=r.index;t[e]=[o,h.objectNumber,u]}}return t},i.computeMaxEntryByteWidths=function(){for(var t=i.entryTuplesCache.access(),e=[0,0,0],n=0,r=t.length;n<r;n++){var o=t[n],a=o[0],s=o[1],l=o[2],h=ut(a),u=ut(s),c=ut(l);h>e[0]&&(e[0]=h),u>e[1]&&(e[1]=u),c>e[2]&&(e[2]=c)}return e},i.entries=n||[],i.entryTuplesCache=Ln.populatedBy(i.computeEntryTuples),i.maxByteWidthsCache=Ln.populatedBy(i.computeMaxEntryByteWidths),i.indexCache=Ln.populatedBy(i.computeIndex),e.set(Fo.of("Type"),Fo.of("XRef")),i}return n(e,t),e.prototype.addDeletedEntry=function(t,e){var n=Do.Deleted;this.entries.push({type:n,ref:t,nextFreeObjectNumber:e}),this.entryTuplesCache.invalidate(),this.maxByteWidthsCache.invalidate(),this.indexCache.invalidate(),this.contentsCache.invalidate()},e.prototype.addUncompressedEntry=function(t,e){var n=Do.Uncompressed;this.entries.push({type:n,ref:t,offset:e}),this.entryTuplesCache.invalidate(),this.maxByteWidthsCache.invalidate(),this.indexCache.invalidate(),this.contentsCache.invalidate()},e.prototype.addCompressedEntry=function(t,e,n){var r=Do.Compressed;this.entries.push({type:r,ref:t,objectStreamRef:e,index:n}),this.entryTuplesCache.invalidate(),this.maxByteWidthsCache.invalidate(),this.indexCache.invalidate(),this.contentsCache.invalidate()},e.prototype.clone=function(t){var n=this.dict,r=this.entries,i=this.encode;return e.of(n.clone(t),r.slice(),i)},e.prototype.getContentsString=function(){for(var t=this.entryTuplesCache.access(),e=this.maxByteWidthsCache.access(),n="",r=0,i=t.length;r<i;r++){for(var o=t[r],a=o[0],s=o[1],l=o[2],h=q(ct(a)),u=q(ct(s)),c=q(ct(l)),d=e[0]-1;d>=0;d--)n+=(h[d]||0).toString(2);for(d=e[1]-1;d>=0;d--)n+=(u[d]||0).toString(2);for(d=e[2]-1;d>=0;d--)n+=(c[d]||0).toString(2)}return n},e.prototype.getUnencodedContents=function(){for(var t=this.entryTuplesCache.access(),e=this.maxByteWidthsCache.access(),n=new Uint8Array(this.getUnencodedContentsSize()),r=0,i=0,o=t.length;i<o;i++){for(var a=t[i],s=a[0],l=a[1],h=a[2],u=q(ct(s)),c=q(ct(l)),d=q(ct(h)),f=e[0]-1;f>=0;f--)n[r++]=u[f]||0;for(f=e[1]-1;f>=0;f--)n[r++]=c[f]||0;for(f=e[2]-1;f>=0;f--)n[r++]=d[f]||0}return n},e.prototype.getUnencodedContentsSize=function(){var t=this.maxByteWidthsCache.access();return L(t)*this.entries.length},e.prototype.updateDict=function(){t.prototype.updateDict.call(this);var e=this.maxByteWidthsCache.access(),n=this.indexCache.access(),r=this.dict.context;this.dict.set(Fo.of("W"),r.obj(e)),this.dict.set(Fo.of("Index"),r.obj(n))},e.create=function(t,n){void 0===n&&(n=!0);var r=new e(t,[],n);return r.addDeletedEntry(Ro.of(0,65535),0),r},e.of=function(t,n,r){return void 0===r&&(r=!0),new e(t,n,r)},e}(No),Zo=function(t){function e(e,n,r,i){var o=t.call(this,e,n)||this;return o.encodeStreams=r,o.objectsPerStream=i,o}return n(e,t),e.prototype.computeBufferSize=function(){return i(this,void 0,void 0,(function(){var t,e,n,r,i,a,s,l,h,u,c,d,f,p,g,v,y,m,b;return o(this,(function(o){switch(o.label){case 0:t=this.context.largestObjectNumber+1,e=ho.forVersion(1,7),n=e.sizeInBytes()+2,r=Xo.create(this.createTrailerDict(),this.encodeStreams),i=[],a=[],s=[],l=this.context.enumerateIndirectObjects(),d=0,f=l.length,o.label=1;case 1:return d<f?(h=l[d],g=h[0],u=h[1],g===this.context.trailerInfo.Encrypt||u instanceof Ao||u instanceof Ho||0!==g.generationNumber?(i.push(h),r.addUncompressedEntry(g,n),n+=this.computeIndirectObjectSize(h),this.shouldWaitForTick(1)?[4,X()]:[3,3]):[3,4]):[3,6];case 2:o.sent(),o.label=3;case 3:return[3,5];case 4:p=E(a),c=E(s),p&&p.length%this.objectsPerStream!=0||(p=[],a.push(p),c=Ro.of(t++),s.push(c)),r.addCompressedEntry(g,c,p.length),p.push(h),o.label=5;case 5:return d++,[3,1];case 6:d=0,f=a.length,o.label=7;case 7:return d<f?(p=a[d],g=s[d],v=Ko.withContextAndObjects(this.context,p,this.encodeStreams),r.addUncompressedEntry(g,n),n+=this.computeIndirectObjectSize([g,v]),i.push([g,v]),this.shouldWaitForTick(p.length)?[4,X()]:[3,9]):[3,10];case 8:o.sent(),o.label=9;case 9:return d++,[3,7];case 10:return y=Ro.of(t++),r.dict.set(Fo.of("Size"),co.of(t)),r.addUncompressedEntry(y,n),m=n,n+=this.computeIndirectObjectSize([y,r]),i.push([y,r]),b=qo.forLastCrossRefSectionOffset(m),[2,{size:n+=b.sizeInBytes(),header:e,indirectObjects:i,trailer:b}]}}))}))},e.forContext=function(t,n,r,i){return void 0===r&&(r=!0),void 0===i&&(i=50),new e(t,n,r,i)},e}(Go),Yo=function(t){function e(e){var n=t.call(this)||this;return n.value=e,n}return n(e,t),e.prototype.asBytes=function(){for(var t=this.value+(this.value.length%2==1?"0":""),e=t.length,n=new Uint8Array(t.length/2),r=0,i=0;r<e;){var o=parseInt(t.substring(r,r+2),16);n[i]=o,r+=2,i+=1}return n},e.prototype.decodeText=function(){var t=this.asBytes();return lt(t)?et(t):qn(t)},e.prototype.decodeDate=function(){var t=this.decodeText(),e=B(t);if(!e)throw new tr(t);return e},e.prototype.asString=function(){return this.value},e.prototype.clone=function(){return e.of(this.value)},e.prototype.toString=function(){return"<"+this.value+">"},e.prototype.sizeInBytes=function(){return this.value.length+2},e.prototype.copyBytesInto=function(t,e){return t[e++]=mr.LessThan,e+=k(this.value,t,e),t[e++]=mr.GreaterThan,this.value.length+2},e.of=function(t){return new e(t)},e.fromText=function(t){for(var n=Z(t),r="",i=0,o=n.length;i<o;i++)r+=y(n[i],4);return new e(r)},e}(uo),Jo=function(){function t(t,e){this.encoding=t===ln.ZapfDingbats?vn.ZapfDingbats:t===ln.Symbol?vn.Symbol:vn.WinAnsi,this.font=dn.load(t),this.fontName=this.font.FontName,this.customName=e}return t.prototype.encodeText=function(t){for(var e=this.encodeTextAsGlyphs(t),n=new Array(e.length),r=0,i=e.length;r<i;r++)n[r]=m(e[r].code);return Yo.of(n.join(""))},t.prototype.widthOfTextAtSize=function(t,e){for(var n=this.encodeTextAsGlyphs(t),r=0,i=0,o=n.length;i<o;i++){var a=n[i].name,s=(n[i+1]||{}).name,l=this.font.getXAxisKerningForPair(a,s)||0;r+=this.widthOfGlyph(a)+l}return r*(e/1e3)},t.prototype.heightOfFontAtSize=function(t,e){void 0===e&&(e={});var n=e.descender,r=void 0===n||n,i=this.font,o=i.Ascender,a=i.Descender,s=i.FontBBox,l=(o||s[3])-(a||s[1]);return r||(l+=a||0),l/1e3*t},t.prototype.sizeOfFontAtHeight=function(t){var e=this.font,n=e.Ascender,r=e.Descender,i=e.FontBBox;return 1e3*t/((n||i[3])-(r||i[1]))},t.prototype.embedIntoContext=function(t,e){var n=t.obj({Type:"Font",Subtype:"Type1",BaseFont:this.customName||this.fontName,Encoding:this.encoding===vn.WinAnsi?"WinAnsiEncoding":void 0});return e?(t.assign(e,n),e):t.register(n)},t.prototype.widthOfGlyph=function(t){return this.font.getWidthOfGlyph(t)||250},t.prototype.encodeTextAsGlyphs=function(t){for(var e=Array.from(t),n=new Array(e.length),r=0,i=e.length;r<i;r++){var o=v(e[r]);n[r]=this.encoding.encodeUnicodeCodePoint(o)}return n},t.for=function(e,n){return new t(e,n)},t}(),Qo=function(t){return"/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo <<\n  /Registry (Adobe)\n  /Ordering (UCS)\n  /Supplement 0\n>> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000><ffff>\nendcodespacerange\n"+t.length+" beginbfchar\n"+t.map((function(t){return t[0]+" "+t[1]})).join("\n")+"\nendbfchar\nendcmap\nCMapName currentdict /CMap defineresource pop\nend\nend"},$o=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];return"<"+t.join("")+">"},ta=function(t){return y(t,4)},ea=function(t){if(Y(t))return ta(t);if(J(t)){var e=Q(t),n=$(t);return""+ta(e)+ta(n)}var r=m(t);throw new Error("0x"+r+" is not a valid UTF-8 or UTF-16 codepoint.")},na=function(t){function e(e){var n=t.call(this)||this;return n.value=e,n}return n(e,t),e.prototype.asBytes=function(){for(var t=[],e="",n=!1,r=function(e){void 0!==e&&t.push(e),n=!1},i=0,o=this.value.length;i<o;i++){var a=this.value[i],s=g(a),l=this.value[i+1];n?s===mr.Newline||s===mr.CarriageReturn?r():s===mr.n?r(mr.Newline):s===mr.r?r(mr.CarriageReturn):s===mr.t?r(mr.Tab):s===mr.b?r(mr.Backspace):s===mr.f?r(mr.FormFeed):s===mr.LeftParen?r(mr.LeftParen):s===mr.RightParen?r(mr.RightParen):s===mr.Backspace?r(mr.BackSlash):s>=mr.Zero&&s<=mr.Seven?3!==(e+=a).length&&l>="0"&&l<="7"||(r(parseInt(e,8)),e=""):r(s):s===mr.BackSlash?n=!0:r(s)}return new Uint8Array(t)},e.prototype.decodeText=function(){var t=this.asBytes();return lt(t)?et(t):qn(t)},e.prototype.decodeDate=function(){var t=this.decodeText(),e=B(t);if(!e)throw new tr(t);return e},e.prototype.asString=function(){return this.value},e.prototype.clone=function(){return e.of(this.value)},e.prototype.toString=function(){return"("+this.value+")"},e.prototype.sizeInBytes=function(){return this.value.length+2},e.prototype.copyBytesInto=function(t,e){return t[e++]=mr.LeftParen,e+=k(this.value,t,e),t[e++]=mr.RightParen,this.value.length+2},e.of=function(t){return new e(t)},e.fromDate=function(t){return new e("D:"+x(String(t.getUTCFullYear()),4,"0")+x(String(t.getUTCMonth()+1),2,"0")+x(String(t.getUTCDate()),2,"0")+x(String(t.getUTCHours()),2,"0")+x(String(t.getUTCMinutes()),2,"0")+x(String(t.getUTCSeconds()),2,"0")+"Z")},e}(uo),ra=function(){function t(t,e,n,r){var i=this;this.allGlyphsInFontSortedById=function(){for(var t=new Array(i.font.characterSet.length),e=0,n=t.length;e<n;e++){var r=i.font.characterSet[e];t[e]=i.font.glyphForCodePoint(r)}return W(t.sort(V),(function(t){return t.id}))},this.font=t,this.scale=1e3/this.font.unitsPerEm,this.fontData=e,this.fontName=this.font.postscriptName||"Font",this.customName=n,this.fontFeatures=r,this.baseFontName="",this.glyphCache=Ln.populatedBy(this.allGlyphsInFontSortedById)}return t.for=function(e,n,r,a){return i(this,void 0,void 0,(function(){return o(this,(function(i){switch(i.label){case 0:return[4,e.create(n)];case 1:return[2,new t(i.sent(),n,r,a)]}}))}))},t.prototype.encodeText=function(t){for(var e=this.font.layout(t,this.fontFeatures).glyphs,n=new Array(e.length),r=0,i=e.length;r<i;r++)n[r]=y(e[r].id,4);return Yo.of(n.join(""))},t.prototype.widthOfTextAtSize=function(t,e){for(var n=this.font.layout(t,this.fontFeatures).glyphs,r=0,i=0,o=n.length;i<o;i++)r+=n[i].advanceWidth*this.scale;return r*(e/1e3)},t.prototype.heightOfFontAtSize=function(t,e){void 0===e&&(e={});var n=e.descender,r=void 0===n||n,i=this.font,o=i.ascent,a=i.descent,s=i.bbox,l=(o||s.maxY)*this.scale-(a||s.minY)*this.scale;return r||(l-=Math.abs(a)||0),l/1e3*t},t.prototype.sizeOfFontAtHeight=function(t){var e=this.font,n=e.ascent,r=e.descent,i=e.bbox;return 1e3*t/((n||i.maxY)*this.scale-(r||i.minY)*this.scale)},t.prototype.embedIntoContext=function(t,e){return this.baseFontName=this.customName||t.addRandomSuffix(this.fontName),this.embedFontDict(t,e)},t.prototype.embedFontDict=function(t,e){return i(this,void 0,void 0,(function(){var n,r,i;return o(this,(function(o){switch(o.label){case 0:return[4,this.embedCIDFontDict(t)];case 1:return n=o.sent(),r=this.embedUnicodeCmap(t),i=t.obj({Type:"Font",Subtype:"Type0",BaseFont:this.baseFontName,Encoding:"Identity-H",DescendantFonts:[n],ToUnicode:r}),e?(t.assign(e,i),[2,e]):[2,t.register(i)]}}))}))},t.prototype.isCFF=function(){return this.font.cff},t.prototype.embedCIDFontDict=function(t){return i(this,void 0,void 0,(function(){var e,n;return o(this,(function(r){switch(r.label){case 0:return[4,this.embedFontDescriptor(t)];case 1:return e=r.sent(),n=t.obj({Type:"Font",Subtype:this.isCFF()?"CIDFontType0":"CIDFontType2",CIDToGIDMap:"Identity",BaseFont:this.baseFontName,CIDSystemInfo:{Registry:na.of("Adobe"),Ordering:na.of("Identity"),Supplement:0},FontDescriptor:e,W:this.computeWidths()}),[2,t.register(n)]}}))}))},t.prototype.embedFontDescriptor=function(t){return i(this,void 0,void 0,(function(){var e,n,r,i,a,s,l,h,u,c,d,f,p,g,v;return o(this,(function(o){switch(o.label){case 0:return[4,this.embedFontStream(t)];case 1:return e=o.sent(),n=this.scale,r=this.font,i=r.italicAngle,a=r.ascent,s=r.descent,l=r.capHeight,h=r.xHeight,u=this.font.bbox,c=u.minX,d=u.minY,f=u.maxX,p=u.maxY,g=t.obj(((v={Type:"FontDescriptor",FontName:this.baseFontName,Flags:(w=this.font,x=w["OS/2"]?w["OS/2"].sFamilyClass:0,y={fixedPitch:w.post.isFixedPitch,serif:1<=x&&x<=7,symbolic:!0,script:10===x,italic:w.head.macStyle.italic},m=0,b=function(t){m|=1<<t-1},y.fixedPitch&&b(1),y.serif&&b(2),y.symbolic&&b(3),y.script&&b(4),y.nonsymbolic&&b(6),y.italic&&b(7),y.allCap&&b(17),y.smallCap&&b(18),y.forceBold&&b(19),m),FontBBox:[c*n,d*n,f*n,p*n],ItalicAngle:i,Ascent:a*n,Descent:s*n,CapHeight:(l||a)*n,XHeight:(h||0)*n,StemV:0})[this.isCFF()?"FontFile3":"FontFile2"]=e,v)),[2,t.register(g)]}var y,m,b,w,x}))}))},t.prototype.serializeFont=function(){return i(this,void 0,void 0,(function(){return o(this,(function(t){return[2,this.fontData]}))}))},t.prototype.embedFontStream=function(t){return i(this,void 0,void 0,(function(){var e,n,r;return o(this,(function(i){switch(i.label){case 0:return r=(n=t).flateStream,[4,this.serializeFont()];case 1:return e=r.apply(n,[i.sent(),{Subtype:this.isCFF()?"CIDFontType0C":void 0}]),[2,t.register(e)]}}))}))},t.prototype.embedUnicodeCmap=function(t){var e=function(t,e){for(var n=new Array(t.length),r=0,i=t.length;r<i;r++){var o=t[r],a=$o(ta(e(o))),s=$o.apply(void 0,o.codePoints.map(ea));n[r]=[a,s]}return Qo(n)}(this.glyphCache.access(),this.glyphId.bind(this)),n=t.flateStream(e);return t.register(n)},t.prototype.glyphId=function(t){return t?t.id:-1},t.prototype.computeWidths=function(){for(var t=this.glyphCache.access(),e=[],n=[],r=0,i=t.length;r<i;r++){var o=t[r],a=t[r-1],s=this.glyphId(o),l=this.glyphId(a);0===r?e.push(s):s-l!=1&&(e.push(n),e.push(s),n=[]),n.push(o.advanceWidth*this.scale)}return e.push(n),e},t}(),ia=function(t){function e(e,n,r,i){var o=t.call(this,e,n,r,i)||this;return o.subset=o.font.createSubset(),o.glyphs=[],o.glyphCache=Ln.populatedBy((function(){return o.glyphs})),o.glyphIdMap=new Map,o}return n(e,t),e.for=function(t,n,r,a){return i(this,void 0,void 0,(function(){return o(this,(function(i){switch(i.label){case 0:return[4,t.create(n)];case 1:return[2,new e(i.sent(),n,r,a)]}}))}))},e.prototype.encodeText=function(t){for(var e=this.font.layout(t,this.fontFeatures).glyphs,n=new Array(e.length),r=0,i=e.length;r<i;r++){var o=e[r],a=this.subset.includeGlyph(o);this.glyphs[a-1]=o,this.glyphIdMap.set(o.id,a),n[r]=y(a,4)}return this.glyphCache.invalidate(),Yo.of(n.join(""))},e.prototype.isCFF=function(){return this.subset.cff},e.prototype.glyphId=function(t){return t?this.glyphIdMap.get(t.id):-1},e.prototype.serializeFont=function(){var t=this;return new Promise((function(e,n){var r=[];t.subset.encodeStream().on("data",(function(t){return r.push(t)})).on("end",(function(){return e(I(r))})).on("error",(function(t){return n(t)}))}))},e}(ra);(_o=t.AFRelationship||(t.AFRelationship={})).Source="Source",_o.Data="Data",_o.Alternative="Alternative",_o.Supplement="Supplement",_o.EncryptedPayload="EncryptedPayload",_o.FormData="EncryptedPayload",_o.Schema="Schema",_o.Unspecified="Unspecified";var oa,aa=function(){function t(t,e,n){void 0===n&&(n={}),this.fileData=t,this.fileName=e,this.options=n}return t.for=function(e,n,r){return void 0===r&&(r={}),new t(e,n,r)},t.prototype.embedIntoContext=function(t,e){return i(this,void 0,void 0,(function(){var n,r,i,a,s,l,h,u,c;return o(this,(function(o){return n=this.options,r=n.mimeType,i=n.description,a=n.creationDate,s=n.modificationDate,l=n.afRelationship,h=t.flateStream(this.fileData,{Type:"EmbeddedFile",Subtype:null!=r?r:void 0,Params:{Size:this.fileData.length,CreationDate:a?na.fromDate(a):void 0,ModDate:s?na.fromDate(s):void 0}}),u=t.register(h),c=t.obj({Type:"Filespec",F:na.of(this.fileName),UF:Yo.fromText(this.fileName),EF:{F:u},Desc:i?Yo.fromText(i):void 0,AFRelationship:null!=l?l:void 0}),e?(t.assign(e,c),[2,e]):[2,t.register(c)]}))}))},t}(),sa=[65472,65473,65474,65475,65477,65478,65479,65480,65481,65482,65483,65484,65485,65486,65487];!function(t){t.DeviceGray="DeviceGray",t.DeviceRGB="DeviceRGB",t.DeviceCMYK="DeviceCMYK"}(oa||(oa={}));var la={1:oa.DeviceGray,3:oa.DeviceRGB,4:oa.DeviceCMYK},ha=function(){function t(t,e,n,r,i){this.imageData=t,this.bitsPerComponent=e,this.width=n,this.height=r,this.colorSpace=i}return t.for=function(e){return i(this,void 0,void 0,(function(){var n,r,i,a,s,l,h,u;return o(this,(function(o){if(n=new DataView(e.buffer),65496!==n.getUint16(0))throw new Error("SOI not found in JPEG");for(r=2;r<n.byteLength&&(i=n.getUint16(r),r+=2,!sa.includes(i));)r+=n.getUint16(r);if(!sa.includes(i))throw new Error("Invalid JPEG");if(r+=2,a=n.getUint8(r++),s=n.getUint16(r),r+=2,l=n.getUint16(r),r+=2,h=n.getUint8(r++),!(u=la[h]))throw new Error("Unknown JPEG channel.");return[2,new t(e,a,l,s,u)]}))}))},t.prototype.embedIntoContext=function(t,e){return i(this,void 0,void 0,(function(){var n;return o(this,(function(r){return n=t.stream(this.imageData,{Type:"XObject",Subtype:"Image",BitsPerComponent:this.bitsPerComponent,Width:this.width,Height:this.height,ColorSpace:this.colorSpace,Filter:"DCTDecode",Decode:this.colorSpace===oa.DeviceCMYK?[1,0,1,0,1,0,1,0]:void 0}),e?(t.assign(e,n),[2,e]):[2,t.register(n)]}))}))},t}(),ua=ft((function(t,e){var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;function r(t,e){return Object.prototype.hasOwnProperty.call(t,e)}e.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var n=e.shift();if(n){if("object"!=typeof n)throw new TypeError(n+"must be non-object");for(var i in n)r(n,i)&&(t[i]=n[i])}}return t},e.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var i={arraySet:function(t,e,n,r,i){if(e.subarray&&t.subarray)t.set(e.subarray(n,n+r),i);else for(var o=0;o<r;o++)t[i+o]=e[n+o]},flattenChunks:function(t){var e,n,r,i,o,a;for(r=0,e=0,n=t.length;e<n;e++)r+=t[e].length;for(a=new Uint8Array(r),i=0,e=0,n=t.length;e<n;e++)o=t[e],a.set(o,i),i+=o.length;return a}},o={arraySet:function(t,e,n,r,i){for(var o=0;o<r;o++)t[i+o]=e[n+o]},flattenChunks:function(t){return[].concat.apply([],t)}};e.setTyped=function(t){t?(e.Buf8=Uint8Array,e.Buf16=Uint16Array,e.Buf32=Int32Array,e.assign(e,i)):(e.Buf8=Array,e.Buf16=Array,e.Buf32=Array,e.assign(e,o))},e.setTyped(n)}));function ca(t){for(var e=t.length;--e>=0;)t[e]=0}var da=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],fa=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],pa=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],ga=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],va=new Array(576);ca(va);var ya=new Array(60);ca(ya);var ma=new Array(512);ca(ma);var ba=new Array(256);ca(ba);var wa=new Array(29);ca(wa);var xa,ka,Fa,Sa=new Array(30);function Ca(t,e,n,r,i){this.static_tree=t,this.extra_bits=e,this.extra_base=n,this.elems=r,this.max_length=i,this.has_stree=t&&t.length}function Aa(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function Ta(t){return t<256?ma[t]:ma[256+(t>>>7)]}function Pa(t,e){t.pending_buf[t.pending++]=255&e,t.pending_buf[t.pending++]=e>>>8&255}function za(t,e,n){t.bi_valid>16-n?(t.bi_buf|=e<<t.bi_valid&65535,Pa(t,t.bi_buf),t.bi_buf=e>>16-t.bi_valid,t.bi_valid+=n-16):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=n)}function Ra(t,e,n){za(t,n[2*e],n[2*e+1])}function Oa(t,e){var n=0;do{n|=1&t,t>>>=1,n<<=1}while(--e>0);return n>>>1}function Da(t,e,n){var r,i,o=new Array(16),a=0;for(r=1;r<=15;r++)o[r]=a=a+n[r-1]<<1;for(i=0;i<=e;i++){var s=t[2*i+1];0!==s&&(t[2*i]=Oa(o[s]++,s))}}function Ba(t){var e;for(e=0;e<286;e++)t.dyn_ltree[2*e]=0;for(e=0;e<30;e++)t.dyn_dtree[2*e]=0;for(e=0;e<19;e++)t.bl_tree[2*e]=0;t.dyn_ltree[512]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function Na(t){t.bi_valid>8?Pa(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function Ea(t,e,n,r){var i=2*e,o=2*n;return t[i]<t[o]||t[i]===t[o]&&r[e]<=r[n]}function ja(t,e,n){for(var r=t.heap[n],i=n<<1;i<=t.heap_len&&(i<t.heap_len&&Ea(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!Ea(e,r,t.heap[i],t.depth));)t.heap[n]=t.heap[i],n=i,i<<=1;t.heap[n]=r}function Ma(t,e,n){var r,i,o,a,s=0;if(0!==t.last_lit)do{r=t.pending_buf[t.d_buf+2*s]<<8|t.pending_buf[t.d_buf+2*s+1],i=t.pending_buf[t.l_buf+s],s++,0===r?Ra(t,i,e):(Ra(t,(o=ba[i])+256+1,e),0!==(a=da[o])&&za(t,i-=wa[o],a),Ra(t,o=Ta(--r),n),0!==(a=fa[o])&&za(t,r-=Sa[o],a))}while(s<t.last_lit);Ra(t,256,e)}function Ia(t,e){var n,r,i,o=e.dyn_tree,a=e.stat_desc.static_tree,s=e.stat_desc.has_stree,l=e.stat_desc.elems,h=-1;for(t.heap_len=0,t.heap_max=573,n=0;n<l;n++)0!==o[2*n]?(t.heap[++t.heap_len]=h=n,t.depth[n]=0):o[2*n+1]=0;for(;t.heap_len<2;)o[2*(i=t.heap[++t.heap_len]=h<2?++h:0)]=1,t.depth[i]=0,t.opt_len--,s&&(t.static_len-=a[2*i+1]);for(e.max_code=h,n=t.heap_len>>1;n>=1;n--)ja(t,o,n);i=l;do{n=t.heap[1],t.heap[1]=t.heap[t.heap_len--],ja(t,o,1),r=t.heap[1],t.heap[--t.heap_max]=n,t.heap[--t.heap_max]=r,o[2*i]=o[2*n]+o[2*r],t.depth[i]=(t.depth[n]>=t.depth[r]?t.depth[n]:t.depth[r])+1,o[2*n+1]=o[2*r+1]=i,t.heap[1]=i++,ja(t,o,1)}while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],function(t,e){var n,r,i,o,a,s,l=e.dyn_tree,h=e.max_code,u=e.stat_desc.static_tree,c=e.stat_desc.has_stree,d=e.stat_desc.extra_bits,f=e.stat_desc.extra_base,p=e.stat_desc.max_length,g=0;for(o=0;o<=15;o++)t.bl_count[o]=0;for(l[2*t.heap[t.heap_max]+1]=0,n=t.heap_max+1;n<573;n++)(o=l[2*l[2*(r=t.heap[n])+1]+1]+1)>p&&(o=p,g++),l[2*r+1]=o,r>h||(t.bl_count[o]++,a=0,r>=f&&(a=d[r-f]),s=l[2*r],t.opt_len+=s*(o+a),c&&(t.static_len+=s*(u[2*r+1]+a)));if(0!==g){do{for(o=p-1;0===t.bl_count[o];)o--;t.bl_count[o]--,t.bl_count[o+1]+=2,t.bl_count[p]--,g-=2}while(g>0);for(o=p;0!==o;o--)for(r=t.bl_count[o];0!==r;)(i=t.heap[--n])>h||(l[2*i+1]!==o&&(t.opt_len+=(o-l[2*i+1])*l[2*i],l[2*i+1]=o),r--)}}(t,e),Da(o,h,t.bl_count)}function Ua(t,e,n){var r,i,o=-1,a=e[1],s=0,l=7,h=4;for(0===a&&(l=138,h=3),e[2*(n+1)+1]=65535,r=0;r<=n;r++)i=a,a=e[2*(r+1)+1],++s<l&&i===a||(s<h?t.bl_tree[2*i]+=s:0!==i?(i!==o&&t.bl_tree[2*i]++,t.bl_tree[32]++):s<=10?t.bl_tree[34]++:t.bl_tree[36]++,s=0,o=i,0===a?(l=138,h=3):i===a?(l=6,h=3):(l=7,h=4))}function Va(t,e,n){var r,i,o=-1,a=e[1],s=0,l=7,h=4;for(0===a&&(l=138,h=3),r=0;r<=n;r++)if(i=a,a=e[2*(r+1)+1],!(++s<l&&i===a)){if(s<h)do{Ra(t,i,t.bl_tree)}while(0!=--s);else 0!==i?(i!==o&&(Ra(t,i,t.bl_tree),s--),Ra(t,16,t.bl_tree),za(t,s-3,2)):s<=10?(Ra(t,17,t.bl_tree),za(t,s-3,3)):(Ra(t,18,t.bl_tree),za(t,s-11,7));s=0,o=i,0===a?(l=138,h=3):i===a?(l=6,h=3):(l=7,h=4)}}ca(Sa);var Wa=!1;function qa(t,e,n,r){za(t,0+(r?1:0),3),function(t,e,n,r){Na(t),r&&(Pa(t,n),Pa(t,~n)),ua.arraySet(t.pending_buf,t.window,e,n,t.pending),t.pending+=n}(t,e,n,!0)}var La={_tr_init:function(t){Wa||(!function(){var t,e,n,r,i,o=new Array(16);for(n=0,r=0;r<28;r++)for(wa[r]=n,t=0;t<1<<da[r];t++)ba[n++]=r;for(ba[n-1]=r,i=0,r=0;r<16;r++)for(Sa[r]=i,t=0;t<1<<fa[r];t++)ma[i++]=r;for(i>>=7;r<30;r++)for(Sa[r]=i<<7,t=0;t<1<<fa[r]-7;t++)ma[256+i++]=r;for(e=0;e<=15;e++)o[e]=0;for(t=0;t<=143;)va[2*t+1]=8,t++,o[8]++;for(;t<=255;)va[2*t+1]=9,t++,o[9]++;for(;t<=279;)va[2*t+1]=7,t++,o[7]++;for(;t<=287;)va[2*t+1]=8,t++,o[8]++;for(Da(va,287,o),t=0;t<30;t++)ya[2*t+1]=5,ya[2*t]=Oa(t,5);xa=new Ca(va,da,257,286,15),ka=new Ca(ya,fa,0,30,15),Fa=new Ca(new Array(0),pa,0,19,7)}(),Wa=!0),t.l_desc=new Aa(t.dyn_ltree,xa),t.d_desc=new Aa(t.dyn_dtree,ka),t.bl_desc=new Aa(t.bl_tree,Fa),t.bi_buf=0,t.bi_valid=0,Ba(t)},_tr_stored_block:qa,_tr_flush_block:function(t,e,n,r){var i,o,a=0;t.level>0?(2===t.strm.data_type&&(t.strm.data_type=function(t){var e,n=4093624447;for(e=0;e<=31;e++,n>>>=1)if(1&n&&0!==t.dyn_ltree[2*e])return 0;if(0!==t.dyn_ltree[18]||0!==t.dyn_ltree[20]||0!==t.dyn_ltree[26])return 1;for(e=32;e<256;e++)if(0!==t.dyn_ltree[2*e])return 1;return 0}(t)),Ia(t,t.l_desc),Ia(t,t.d_desc),a=function(t){var e;for(Ua(t,t.dyn_ltree,t.l_desc.max_code),Ua(t,t.dyn_dtree,t.d_desc.max_code),Ia(t,t.bl_desc),e=18;e>=3&&0===t.bl_tree[2*ga[e]+1];e--);return t.opt_len+=3*(e+1)+5+5+4,e}(t),i=t.opt_len+3+7>>>3,(o=t.static_len+3+7>>>3)<=i&&(i=o)):i=o=n+5,n+4<=i&&-1!==e?qa(t,e,n,r):4===t.strategy||o===i?(za(t,2+(r?1:0),3),Ma(t,va,ya)):(za(t,4+(r?1:0),3),function(t,e,n,r){var i;for(za(t,e-257,5),za(t,n-1,5),za(t,r-4,4),i=0;i<r;i++)za(t,t.bl_tree[2*ga[i]+1],3);Va(t,t.dyn_ltree,e-1),Va(t,t.dyn_dtree,n-1)}(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),Ma(t,t.dyn_ltree,t.dyn_dtree)),Ba(t),r&&Na(t)},_tr_tally:function(t,e,n){return t.pending_buf[t.d_buf+2*t.last_lit]=e>>>8&255,t.pending_buf[t.d_buf+2*t.last_lit+1]=255&e,t.pending_buf[t.l_buf+t.last_lit]=255&n,t.last_lit++,0===e?t.dyn_ltree[2*n]++:(t.matches++,e--,t.dyn_ltree[2*(ba[n]+256+1)]++,t.dyn_dtree[2*Ta(e)]++),t.last_lit===t.lit_bufsize-1},_tr_align:function(t){za(t,2,3),Ra(t,256,va),function(t){16===t.bi_valid?(Pa(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=255&t.bi_buf,t.bi_buf>>=8,t.bi_valid-=8)}(t)}};var Ka=function(t,e,n,r){for(var i=65535&t|0,o=t>>>16&65535|0,a=0;0!==n;){n-=a=n>2e3?2e3:n;do{o=o+(i=i+e[r++]|0)|0}while(--a);i%=65521,o%=65521}return i|o<<16|0};var Ga=function(){for(var t,e=[],n=0;n<256;n++){t=n;for(var r=0;r<8;r++)t=1&t?3988292384^t>>>1:t>>>1;e[n]=t}return e}();var Ha,_a=function(t,e,n,r){var i=Ga,o=r+n;t^=-1;for(var a=r;a<o;a++)t=t>>>8^i[255&(t^e[a])];return-1^t},Xa={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"};function Za(t,e){return t.msg=Xa[e],e}function Ya(t){return(t<<1)-(t>4?9:0)}function Ja(t){for(var e=t.length;--e>=0;)t[e]=0}function Qa(t){var e=t.state,n=e.pending;n>t.avail_out&&(n=t.avail_out),0!==n&&(ua.arraySet(t.output,e.pending_buf,e.pending_out,n,t.next_out),t.next_out+=n,e.pending_out+=n,t.total_out+=n,t.avail_out-=n,e.pending-=n,0===e.pending&&(e.pending_out=0))}function $a(t,e){La._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,Qa(t.strm)}function ts(t,e){t.pending_buf[t.pending++]=e}function es(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=255&e}function ns(t,e,n,r){var i=t.avail_in;return i>r&&(i=r),0===i?0:(t.avail_in-=i,ua.arraySet(e,t.input,t.next_in,i,n),1===t.state.wrap?t.adler=Ka(t.adler,e,i,n):2===t.state.wrap&&(t.adler=_a(t.adler,e,i,n)),t.next_in+=i,t.total_in+=i,i)}function rs(t,e){var n,r,i=t.max_chain_length,o=t.strstart,a=t.prev_length,s=t.nice_match,l=t.strstart>t.w_size-262?t.strstart-(t.w_size-262):0,h=t.window,u=t.w_mask,c=t.prev,d=t.strstart+258,f=h[o+a-1],p=h[o+a];t.prev_length>=t.good_match&&(i>>=2),s>t.lookahead&&(s=t.lookahead);do{if(h[(n=e)+a]===p&&h[n+a-1]===f&&h[n]===h[o]&&h[++n]===h[o+1]){o+=2,n++;do{}while(h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&h[++o]===h[++n]&&o<d);if(r=258-(d-o),o=d-258,r>a){if(t.match_start=e,a=r,r>=s)break;f=h[o+a-1],p=h[o+a]}}}while((e=c[e&u])>l&&0!=--i);return a<=t.lookahead?a:t.lookahead}function is(t){var e,n,r,i,o,a=t.w_size;do{if(i=t.window_size-t.lookahead-t.strstart,t.strstart>=a+(a-262)){ua.arraySet(t.window,t.window,a,a,0),t.match_start-=a,t.strstart-=a,t.block_start-=a,e=n=t.hash_size;do{r=t.head[--e],t.head[e]=r>=a?r-a:0}while(--n);e=n=a;do{r=t.prev[--e],t.prev[e]=r>=a?r-a:0}while(--n);i+=a}if(0===t.strm.avail_in)break;if(n=ns(t.strm,t.window,t.strstart+t.lookahead,i),t.lookahead+=n,t.lookahead+t.insert>=3)for(o=t.strstart-t.insert,t.ins_h=t.window[o],t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+3-1])&t.hash_mask,t.prev[o&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=o,o++,t.insert--,!(t.lookahead+t.insert<3)););}while(t.lookahead<262&&0!==t.strm.avail_in)}function os(t,e){for(var n,r;;){if(t.lookahead<262){if(is(t),t.lookahead<262&&0===e)return 1;if(0===t.lookahead)break}if(n=0,t.lookahead>=3&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),0!==n&&t.strstart-n<=t.w_size-262&&(t.match_length=rs(t,n)),t.match_length>=3)if(r=La._tr_tally(t,t.strstart-t.match_start,t.match_length-3),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=3){t.match_length--;do{t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart}while(0!=--t.match_length);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else r=La._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(r&&($a(t,!1),0===t.strm.avail_out))return 1}return t.insert=t.strstart<2?t.strstart:2,4===e?($a(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&($a(t,!1),0===t.strm.avail_out)?1:2}function as(t,e){for(var n,r,i;;){if(t.lookahead<262){if(is(t),t.lookahead<262&&0===e)return 1;if(0===t.lookahead)break}if(n=0,t.lookahead>=3&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=2,0!==n&&t.prev_length<t.max_lazy_match&&t.strstart-n<=t.w_size-262&&(t.match_length=rs(t,n),t.match_length<=5&&(1===t.strategy||3===t.match_length&&t.strstart-t.match_start>4096)&&(t.match_length=2)),t.prev_length>=3&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-3,r=La._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-3),t.lookahead-=t.prev_length-1,t.prev_length-=2;do{++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+3-1])&t.hash_mask,n=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart)}while(0!=--t.prev_length);if(t.match_available=0,t.match_length=2,t.strstart++,r&&($a(t,!1),0===t.strm.avail_out))return 1}else if(t.match_available){if((r=La._tr_tally(t,0,t.window[t.strstart-1]))&&$a(t,!1),t.strstart++,t.lookahead--,0===t.strm.avail_out)return 1}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(r=La._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<2?t.strstart:2,4===e?($a(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&($a(t,!1),0===t.strm.avail_out)?1:2}function ss(t,e,n,r,i){this.good_length=t,this.max_lazy=e,this.nice_length=n,this.max_chain=r,this.func=i}function ls(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=8,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new ua.Buf16(1146),this.dyn_dtree=new ua.Buf16(122),this.bl_tree=new ua.Buf16(78),Ja(this.dyn_ltree),Ja(this.dyn_dtree),Ja(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new ua.Buf16(16),this.heap=new ua.Buf16(573),Ja(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new ua.Buf16(573),Ja(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function hs(t){var e;return t&&t.state?(t.total_in=t.total_out=0,t.data_type=2,(e=t.state).pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?42:113,t.adler=2===e.wrap?0:1,e.last_flush=0,La._tr_init(e),0):Za(t,-2)}function us(t){var e,n=hs(t);return 0===n&&((e=t.state).window_size=2*e.w_size,Ja(e.head),e.max_lazy_match=Ha[e.level].max_lazy,e.good_match=Ha[e.level].good_length,e.nice_match=Ha[e.level].nice_length,e.max_chain_length=Ha[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=2,e.match_available=0,e.ins_h=0),n}function cs(t,e,n,r,i,o){if(!t)return-2;var a=1;if(-1===e&&(e=6),r<0?(a=0,r=-r):r>15&&(a=2,r-=16),i<1||i>9||8!==n||r<8||r>15||e<0||e>9||o<0||o>4)return Za(t,-2);8===r&&(r=9);var s=new ls;return t.state=s,s.strm=t,s.wrap=a,s.gzhead=null,s.w_bits=r,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+3-1)/3),s.window=new ua.Buf8(2*s.w_size),s.head=new ua.Buf16(s.hash_size),s.prev=new ua.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=4*s.lit_bufsize,s.pending_buf=new ua.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=o,s.method=n,us(t)}Ha=[new ss(0,0,0,0,(function(t,e){var n=65535;for(n>t.pending_buf_size-5&&(n=t.pending_buf_size-5);;){if(t.lookahead<=1){if(is(t),0===t.lookahead&&0===e)return 1;if(0===t.lookahead)break}t.strstart+=t.lookahead,t.lookahead=0;var r=t.block_start+n;if((0===t.strstart||t.strstart>=r)&&(t.lookahead=t.strstart-r,t.strstart=r,$a(t,!1),0===t.strm.avail_out))return 1;if(t.strstart-t.block_start>=t.w_size-262&&($a(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?($a(t,!0),0===t.strm.avail_out?3:4):(t.strstart>t.block_start&&($a(t,!1),t.strm.avail_out),1)})),new ss(4,4,8,4,os),new ss(4,5,16,8,os),new ss(4,6,32,32,os),new ss(4,4,16,16,as),new ss(8,16,32,32,as),new ss(8,16,128,128,as),new ss(8,32,128,256,as),new ss(32,128,258,1024,as),new ss(32,258,258,4096,as)];var ds={deflateInit:function(t,e){return cs(t,e,8,15,8,0)},deflateInit2:cs,deflateReset:us,deflateResetKeep:hs,deflateSetHeader:function(t,e){return t&&t.state?2!==t.state.wrap?-2:(t.state.gzhead=e,0):-2},deflate:function(t,e){var n,r,i,o;if(!t||!t.state||e>5||e<0)return t?Za(t,-2):-2;if(r=t.state,!t.output||!t.input&&0!==t.avail_in||666===r.status&&4!==e)return Za(t,0===t.avail_out?-5:-2);if(r.strm=t,n=r.last_flush,r.last_flush=e,42===r.status)if(2===r.wrap)t.adler=0,ts(r,31),ts(r,139),ts(r,8),r.gzhead?(ts(r,(r.gzhead.text?1:0)+(r.gzhead.hcrc?2:0)+(r.gzhead.extra?4:0)+(r.gzhead.name?8:0)+(r.gzhead.comment?16:0)),ts(r,255&r.gzhead.time),ts(r,r.gzhead.time>>8&255),ts(r,r.gzhead.time>>16&255),ts(r,r.gzhead.time>>24&255),ts(r,9===r.level?2:r.strategy>=2||r.level<2?4:0),ts(r,255&r.gzhead.os),r.gzhead.extra&&r.gzhead.extra.length&&(ts(r,255&r.gzhead.extra.length),ts(r,r.gzhead.extra.length>>8&255)),r.gzhead.hcrc&&(t.adler=_a(t.adler,r.pending_buf,r.pending,0)),r.gzindex=0,r.status=69):(ts(r,0),ts(r,0),ts(r,0),ts(r,0),ts(r,0),ts(r,9===r.level?2:r.strategy>=2||r.level<2?4:0),ts(r,3),r.status=113);else{var a=8+(r.w_bits-8<<4)<<8;a|=(r.strategy>=2||r.level<2?0:r.level<6?1:6===r.level?2:3)<<6,0!==r.strstart&&(a|=32),a+=31-a%31,r.status=113,es(r,a),0!==r.strstart&&(es(r,t.adler>>>16),es(r,65535&t.adler)),t.adler=1}if(69===r.status)if(r.gzhead.extra){for(i=r.pending;r.gzindex<(65535&r.gzhead.extra.length)&&(r.pending!==r.pending_buf_size||(r.gzhead.hcrc&&r.pending>i&&(t.adler=_a(t.adler,r.pending_buf,r.pending-i,i)),Qa(t),i=r.pending,r.pending!==r.pending_buf_size));)ts(r,255&r.gzhead.extra[r.gzindex]),r.gzindex++;r.gzhead.hcrc&&r.pending>i&&(t.adler=_a(t.adler,r.pending_buf,r.pending-i,i)),r.gzindex===r.gzhead.extra.length&&(r.gzindex=0,r.status=73)}else r.status=73;if(73===r.status)if(r.gzhead.name){i=r.pending;do{if(r.pending===r.pending_buf_size&&(r.gzhead.hcrc&&r.pending>i&&(t.adler=_a(t.adler,r.pending_buf,r.pending-i,i)),Qa(t),i=r.pending,r.pending===r.pending_buf_size)){o=1;break}o=r.gzindex<r.gzhead.name.length?255&r.gzhead.name.charCodeAt(r.gzindex++):0,ts(r,o)}while(0!==o);r.gzhead.hcrc&&r.pending>i&&(t.adler=_a(t.adler,r.pending_buf,r.pending-i,i)),0===o&&(r.gzindex=0,r.status=91)}else r.status=91;if(91===r.status)if(r.gzhead.comment){i=r.pending;do{if(r.pending===r.pending_buf_size&&(r.gzhead.hcrc&&r.pending>i&&(t.adler=_a(t.adler,r.pending_buf,r.pending-i,i)),Qa(t),i=r.pending,r.pending===r.pending_buf_size)){o=1;break}o=r.gzindex<r.gzhead.comment.length?255&r.gzhead.comment.charCodeAt(r.gzindex++):0,ts(r,o)}while(0!==o);r.gzhead.hcrc&&r.pending>i&&(t.adler=_a(t.adler,r.pending_buf,r.pending-i,i)),0===o&&(r.status=103)}else r.status=103;if(103===r.status&&(r.gzhead.hcrc?(r.pending+2>r.pending_buf_size&&Qa(t),r.pending+2<=r.pending_buf_size&&(ts(r,255&t.adler),ts(r,t.adler>>8&255),t.adler=0,r.status=113)):r.status=113),0!==r.pending){if(Qa(t),0===t.avail_out)return r.last_flush=-1,0}else if(0===t.avail_in&&Ya(e)<=Ya(n)&&4!==e)return Za(t,-5);if(666===r.status&&0!==t.avail_in)return Za(t,-5);if(0!==t.avail_in||0!==r.lookahead||0!==e&&666!==r.status){var s=2===r.strategy?function(t,e){for(var n;;){if(0===t.lookahead&&(is(t),0===t.lookahead)){if(0===e)return 1;break}if(t.match_length=0,n=La._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,n&&($a(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?($a(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&($a(t,!1),0===t.strm.avail_out)?1:2}(r,e):3===r.strategy?function(t,e){for(var n,r,i,o,a=t.window;;){if(t.lookahead<=258){if(is(t),t.lookahead<=258&&0===e)return 1;if(0===t.lookahead)break}if(t.match_length=0,t.lookahead>=3&&t.strstart>0&&(r=a[i=t.strstart-1])===a[++i]&&r===a[++i]&&r===a[++i]){o=t.strstart+258;do{}while(r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&r===a[++i]&&i<o);t.match_length=258-(o-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=3?(n=La._tr_tally(t,1,t.match_length-3),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(n=La._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),n&&($a(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,4===e?($a(t,!0),0===t.strm.avail_out?3:4):t.last_lit&&($a(t,!1),0===t.strm.avail_out)?1:2}(r,e):Ha[r.level].func(r,e);if(3!==s&&4!==s||(r.status=666),1===s||3===s)return 0===t.avail_out&&(r.last_flush=-1),0;if(2===s&&(1===e?La._tr_align(r):5!==e&&(La._tr_stored_block(r,0,0,!1),3===e&&(Ja(r.head),0===r.lookahead&&(r.strstart=0,r.block_start=0,r.insert=0))),Qa(t),0===t.avail_out))return r.last_flush=-1,0}return 4!==e?0:r.wrap<=0?1:(2===r.wrap?(ts(r,255&t.adler),ts(r,t.adler>>8&255),ts(r,t.adler>>16&255),ts(r,t.adler>>24&255),ts(r,255&t.total_in),ts(r,t.total_in>>8&255),ts(r,t.total_in>>16&255),ts(r,t.total_in>>24&255)):(es(r,t.adler>>>16),es(r,65535&t.adler)),Qa(t),r.wrap>0&&(r.wrap=-r.wrap),0!==r.pending?0:1)},deflateEnd:function(t){var e;return t&&t.state?42!==(e=t.state.status)&&69!==e&&73!==e&&91!==e&&103!==e&&113!==e&&666!==e?Za(t,-2):(t.state=null,113===e?Za(t,-3):0):-2},deflateSetDictionary:function(t,e){var n,r,i,o,a,s,l,h,u=e.length;if(!t||!t.state)return-2;if(2===(o=(n=t.state).wrap)||1===o&&42!==n.status||n.lookahead)return-2;for(1===o&&(t.adler=Ka(t.adler,e,u,0)),n.wrap=0,u>=n.w_size&&(0===o&&(Ja(n.head),n.strstart=0,n.block_start=0,n.insert=0),h=new ua.Buf8(n.w_size),ua.arraySet(h,e,u-n.w_size,n.w_size,0),e=h,u=n.w_size),a=t.avail_in,s=t.next_in,l=t.input,t.avail_in=u,t.next_in=0,t.input=e,is(n);n.lookahead>=3;){r=n.strstart,i=n.lookahead-2;do{n.ins_h=(n.ins_h<<n.hash_shift^n.window[r+3-1])&n.hash_mask,n.prev[r&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=r,r++}while(--i);n.strstart=r,n.lookahead=2,is(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=2,n.match_available=0,t.next_in=s,t.input=l,t.avail_in=a,n.wrap=o,0},deflateInfo:"pako deflate (from Nodeca project)"},fs=!0,ps=!0;try{String.fromCharCode.apply(null,[0])}catch(t){fs=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(t){ps=!1}for(var gs=new ua.Buf8(256),vs=0;vs<256;vs++)gs[vs]=vs>=252?6:vs>=248?5:vs>=240?4:vs>=224?3:vs>=192?2:1;gs[254]=gs[254]=1;function ys(t,e){if(e<65534&&(t.subarray&&ps||!t.subarray&&fs))return String.fromCharCode.apply(null,ua.shrinkBuf(t,e));for(var n="",r=0;r<e;r++)n+=String.fromCharCode(t[r]);return n}var ms=function(t){var e,n,r,i,o,a=t.length,s=0;for(i=0;i<a;i++)55296==(64512&(n=t.charCodeAt(i)))&&i+1<a&&56320==(64512&(r=t.charCodeAt(i+1)))&&(n=65536+(n-55296<<10)+(r-56320),i++),s+=n<128?1:n<2048?2:n<65536?3:4;for(e=new ua.Buf8(s),o=0,i=0;o<s;i++)55296==(64512&(n=t.charCodeAt(i)))&&i+1<a&&56320==(64512&(r=t.charCodeAt(i+1)))&&(n=65536+(n-55296<<10)+(r-56320),i++),n<128?e[o++]=n:n<2048?(e[o++]=192|n>>>6,e[o++]=128|63&n):n<65536?(e[o++]=224|n>>>12,e[o++]=128|n>>>6&63,e[o++]=128|63&n):(e[o++]=240|n>>>18,e[o++]=128|n>>>12&63,e[o++]=128|n>>>6&63,e[o++]=128|63&n);return e},bs=function(t){return ys(t,t.length)},ws=function(t){for(var e=new ua.Buf8(t.length),n=0,r=e.length;n<r;n++)e[n]=t.charCodeAt(n);return e},xs=function(t,e){var n,r,i,o,a=e||t.length,s=new Array(2*a);for(r=0,n=0;n<a;)if((i=t[n++])<128)s[r++]=i;else if((o=gs[i])>4)s[r++]=65533,n+=o-1;else{for(i&=2===o?31:3===o?15:7;o>1&&n<a;)i=i<<6|63&t[n++],o--;o>1?s[r++]=65533:i<65536?s[r++]=i:(i-=65536,s[r++]=55296|i>>10&1023,s[r++]=56320|1023&i)}return ys(s,r)},ks=function(t,e){var n;for((e=e||t.length)>t.length&&(e=t.length),n=e-1;n>=0&&128==(192&t[n]);)n--;return n<0||0===n?e:n+gs[t[n]]>e?n:e};var Fs=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0},Ss=Object.prototype.toString;function Cs(t){if(!(this instanceof Cs))return new Cs(t);this.options=ua.assign({level:-1,method:8,chunkSize:16384,windowBits:15,memLevel:8,strategy:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Fs,this.strm.avail_out=0;var n=ds.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(0!==n)throw new Error(Xa[n]);if(e.header&&ds.deflateSetHeader(this.strm,e.header),e.dictionary){var r;if(r="string"==typeof e.dictionary?ms(e.dictionary):"[object ArrayBuffer]"===Ss.call(e.dictionary)?new Uint8Array(e.dictionary):e.dictionary,0!==(n=ds.deflateSetDictionary(this.strm,r)))throw new Error(Xa[n]);this._dict_set=!0}}function As(t,e){var n=new Cs(e);if(n.push(t,!0),n.err)throw n.msg||Xa[n.err];return n.result}Cs.prototype.push=function(t,e){var n,r,i=this.strm,o=this.options.chunkSize;if(this.ended)return!1;r=e===~~e?e:!0===e?4:0,"string"==typeof t?i.input=ms(t):"[object ArrayBuffer]"===Ss.call(t)?i.input=new Uint8Array(t):i.input=t,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new ua.Buf8(o),i.next_out=0,i.avail_out=o),1!==(n=ds.deflate(i,r))&&0!==n)return this.onEnd(n),this.ended=!0,!1;0!==i.avail_out&&(0!==i.avail_in||4!==r&&2!==r)||("string"===this.options.to?this.onData(bs(ua.shrinkBuf(i.output,i.next_out))):this.onData(ua.shrinkBuf(i.output,i.next_out)))}while((i.avail_in>0||0===i.avail_out)&&1!==n);return 4===r?(n=ds.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,0===n):2!==r||(this.onEnd(0),i.avail_out=0,!0)},Cs.prototype.onData=function(t){this.chunks.push(t)},Cs.prototype.onEnd=function(t){0===t&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=ua.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var Ts={Deflate:Cs,deflate:As,deflateRaw:function(t,e){return(e=e||{}).raw=!0,As(t,e)},gzip:function(t,e){return(e=e||{}).gzip=!0,As(t,e)}},Ps=function(t,e){var n,r,i,o,a,s,l,h,u,c,d,f,p,g,v,y,m,b,w,x,k,F,S,C,A;n=t.state,r=t.next_in,C=t.input,i=r+(t.avail_in-5),o=t.next_out,A=t.output,a=o-(e-t.avail_out),s=o+(t.avail_out-257),l=n.dmax,h=n.wsize,u=n.whave,c=n.wnext,d=n.window,f=n.hold,p=n.bits,g=n.lencode,v=n.distcode,y=(1<<n.lenbits)-1,m=(1<<n.distbits)-1;t:do{p<15&&(f+=C[r++]<<p,p+=8,f+=C[r++]<<p,p+=8),b=g[f&y];e:for(;;){if(f>>>=w=b>>>24,p-=w,0===(w=b>>>16&255))A[o++]=65535&b;else{if(!(16&w)){if(0==(64&w)){b=g[(65535&b)+(f&(1<<w)-1)];continue e}if(32&w){n.mode=12;break t}t.msg="invalid literal/length code",n.mode=30;break t}x=65535&b,(w&=15)&&(p<w&&(f+=C[r++]<<p,p+=8),x+=f&(1<<w)-1,f>>>=w,p-=w),p<15&&(f+=C[r++]<<p,p+=8,f+=C[r++]<<p,p+=8),b=v[f&m];n:for(;;){if(f>>>=w=b>>>24,p-=w,!(16&(w=b>>>16&255))){if(0==(64&w)){b=v[(65535&b)+(f&(1<<w)-1)];continue n}t.msg="invalid distance code",n.mode=30;break t}if(k=65535&b,p<(w&=15)&&(f+=C[r++]<<p,(p+=8)<w&&(f+=C[r++]<<p,p+=8)),(k+=f&(1<<w)-1)>l){t.msg="invalid distance too far back",n.mode=30;break t}if(f>>>=w,p-=w,k>(w=o-a)){if((w=k-w)>u&&n.sane){t.msg="invalid distance too far back",n.mode=30;break t}if(F=0,S=d,0===c){if(F+=h-w,w<x){x-=w;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}}else if(c<w){if(F+=h+c-w,(w-=c)<x){x-=w;do{A[o++]=d[F++]}while(--w);if(F=0,c<x){x-=w=c;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}}}else if(F+=c-w,w<x){x-=w;do{A[o++]=d[F++]}while(--w);F=o-k,S=A}for(;x>2;)A[o++]=S[F++],A[o++]=S[F++],A[o++]=S[F++],x-=3;x&&(A[o++]=S[F++],x>1&&(A[o++]=S[F++]))}else{F=o-k;do{A[o++]=A[F++],A[o++]=A[F++],A[o++]=A[F++],x-=3}while(x>2);x&&(A[o++]=A[F++],x>1&&(A[o++]=A[F++]))}break}}break}}while(r<i&&o<s);r-=x=p>>3,f&=(1<<(p-=x<<3))-1,t.next_in=r,t.next_out=o,t.avail_in=r<i?i-r+5:5-(r-i),t.avail_out=o<s?s-o+257:257-(o-s),n.hold=f,n.bits=p},zs=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],Rs=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Os=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],Ds=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64],Bs=function(t,e,n,r,i,o,a,s){var l,h,u,c,d,f,p,g,v,y=s.bits,m=0,b=0,w=0,x=0,k=0,F=0,S=0,C=0,A=0,T=0,P=null,z=0,R=new ua.Buf16(16),O=new ua.Buf16(16),D=null,B=0;for(m=0;m<=15;m++)R[m]=0;for(b=0;b<r;b++)R[e[n+b]]++;for(k=y,x=15;x>=1&&0===R[x];x--);if(k>x&&(k=x),0===x)return i[o++]=20971520,i[o++]=20971520,s.bits=1,0;for(w=1;w<x&&0===R[w];w++);for(k<w&&(k=w),C=1,m=1;m<=15;m++)if(C<<=1,(C-=R[m])<0)return-1;if(C>0&&(0===t||1!==x))return-1;for(O[1]=0,m=1;m<15;m++)O[m+1]=O[m]+R[m];for(b=0;b<r;b++)0!==e[n+b]&&(a[O[e[n+b]]++]=b);if(0===t?(P=D=a,f=19):1===t?(P=zs,z-=257,D=Rs,B-=257,f=256):(P=Os,D=Ds,f=-1),T=0,b=0,m=w,d=o,F=k,S=0,u=-1,c=(A=1<<k)-1,1===t&&A>852||2===t&&A>592)return 1;for(;;){p=m-S,a[b]<f?(g=0,v=a[b]):a[b]>f?(g=D[B+a[b]],v=P[z+a[b]]):(g=96,v=0),l=1<<m-S,w=h=1<<F;do{i[d+(T>>S)+(h-=l)]=p<<24|g<<16|v|0}while(0!==h);for(l=1<<m-1;T&l;)l>>=1;if(0!==l?(T&=l-1,T+=l):T=0,b++,0==--R[m]){if(m===x)break;m=e[n+a[b]]}if(m>k&&(T&c)!==u){for(0===S&&(S=k),d+=w,C=1<<(F=m-S);F+S<x&&!((C-=R[F+S])<=0);)F++,C<<=1;if(A+=1<<F,1===t&&A>852||2===t&&A>592)return 1;i[u=T&c]=k<<24|F<<16|d-o|0}}return 0!==T&&(i[d+T]=m-S<<24|64<<16|0),s.bits=k,0};function Ns(t){return(t>>>24&255)+(t>>>8&65280)+((65280&t)<<8)+((255&t)<<24)}function Es(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new ua.Buf16(320),this.work=new ua.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function js(t){var e;return t&&t.state?(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=1&e.wrap),e.mode=1,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new ua.Buf32(852),e.distcode=e.distdyn=new ua.Buf32(592),e.sane=1,e.back=-1,0):-2}function Ms(t){var e;return t&&t.state?((e=t.state).wsize=0,e.whave=0,e.wnext=0,js(t)):-2}function Is(t,e){var n,r;return t&&t.state?(r=t.state,e<0?(n=0,e=-e):(n=1+(e>>4),e<48&&(e&=15)),e&&(e<8||e>15)?-2:(null!==r.window&&r.wbits!==e&&(r.window=null),r.wrap=n,r.wbits=e,Ms(t))):-2}function Us(t,e){var n,r;return t?(r=new Es,t.state=r,r.window=null,0!==(n=Is(t,e))&&(t.state=null),n):-2}var Vs,Ws,qs=!0;function Ls(t){if(qs){var e;for(Vs=new ua.Buf32(512),Ws=new ua.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(Bs(1,t.lens,0,288,Vs,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;Bs(2,t.lens,0,32,Ws,0,t.work,{bits:5}),qs=!1}t.lencode=Vs,t.lenbits=9,t.distcode=Ws,t.distbits=5}function Ks(t,e,n,r){var i,o=t.state;return null===o.window&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new ua.Buf8(o.wsize)),r>=o.wsize?(ua.arraySet(o.window,e,n-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):((i=o.wsize-o.wnext)>r&&(i=r),ua.arraySet(o.window,e,n-r,i,o.wnext),(r-=i)?(ua.arraySet(o.window,e,n-r,r,0),o.wnext=r,o.whave=o.wsize):(o.wnext+=i,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=i))),0}var Gs={inflateReset:Ms,inflateReset2:Is,inflateResetKeep:js,inflateInit:function(t){return Us(t,15)},inflateInit2:Us,inflate:function(t,e){var n,r,i,o,a,s,l,h,u,c,d,f,p,g,v,y,m,b,w,x,k,F,S,C,A=0,T=new ua.Buf8(4),P=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&0!==t.avail_in)return-2;12===(n=t.state).mode&&(n.mode=13),a=t.next_out,i=t.output,l=t.avail_out,o=t.next_in,r=t.input,s=t.avail_in,h=n.hold,u=n.bits,c=s,d=l,F=0;t:for(;;)switch(n.mode){case 1:if(0===n.wrap){n.mode=13;break}for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(2&n.wrap&&35615===h){n.check=0,T[0]=255&h,T[1]=h>>>8&255,n.check=_a(n.check,T,2,0),h=0,u=0,n.mode=2;break}if(n.flags=0,n.head&&(n.head.done=!1),!(1&n.wrap)||(((255&h)<<8)+(h>>8))%31){t.msg="incorrect header check",n.mode=30;break}if(8!=(15&h)){t.msg="unknown compression method",n.mode=30;break}if(u-=4,k=8+(15&(h>>>=4)),0===n.wbits)n.wbits=k;else if(k>n.wbits){t.msg="invalid window size",n.mode=30;break}n.dmax=1<<k,t.adler=n.check=1,n.mode=512&h?10:12,h=0,u=0;break;case 2:for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(n.flags=h,8!=(255&n.flags)){t.msg="unknown compression method",n.mode=30;break}if(57344&n.flags){t.msg="unknown header flags set",n.mode=30;break}n.head&&(n.head.text=h>>8&1),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=_a(n.check,T,2,0)),h=0,u=0,n.mode=3;case 3:for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.head&&(n.head.time=h),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,T[2]=h>>>16&255,T[3]=h>>>24&255,n.check=_a(n.check,T,4,0)),h=0,u=0,n.mode=4;case 4:for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.head&&(n.head.xflags=255&h,n.head.os=h>>8),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=_a(n.check,T,2,0)),h=0,u=0,n.mode=5;case 5:if(1024&n.flags){for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.length=h,n.head&&(n.head.extra_len=h),512&n.flags&&(T[0]=255&h,T[1]=h>>>8&255,n.check=_a(n.check,T,2,0)),h=0,u=0}else n.head&&(n.head.extra=null);n.mode=6;case 6:if(1024&n.flags&&((f=n.length)>s&&(f=s),f&&(n.head&&(k=n.head.extra_len-n.length,n.head.extra||(n.head.extra=new Array(n.head.extra_len)),ua.arraySet(n.head.extra,r,o,f,k)),512&n.flags&&(n.check=_a(n.check,r,f,o)),s-=f,o+=f,n.length-=f),n.length))break t;n.length=0,n.mode=7;case 7:if(2048&n.flags){if(0===s)break t;f=0;do{k=r[o+f++],n.head&&k&&n.length<65536&&(n.head.name+=String.fromCharCode(k))}while(k&&f<s);if(512&n.flags&&(n.check=_a(n.check,r,f,o)),s-=f,o+=f,k)break t}else n.head&&(n.head.name=null);n.length=0,n.mode=8;case 8:if(4096&n.flags){if(0===s)break t;f=0;do{k=r[o+f++],n.head&&k&&n.length<65536&&(n.head.comment+=String.fromCharCode(k))}while(k&&f<s);if(512&n.flags&&(n.check=_a(n.check,r,f,o)),s-=f,o+=f,k)break t}else n.head&&(n.head.comment=null);n.mode=9;case 9:if(512&n.flags){for(;u<16;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h!==(65535&n.check)){t.msg="header crc mismatch",n.mode=30;break}h=0,u=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),t.adler=n.check=0,n.mode=12;break;case 10:for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}t.adler=n.check=Ns(h),h=0,u=0,n.mode=11;case 11:if(0===n.havedict)return t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,2;t.adler=n.check=1,n.mode=12;case 12:if(5===e||6===e)break t;case 13:if(n.last){h>>>=7&u,u-=7&u,n.mode=27;break}for(;u<3;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}switch(n.last=1&h,u-=1,3&(h>>>=1)){case 0:n.mode=14;break;case 1:if(Ls(n),n.mode=20,6===e){h>>>=2,u-=2;break t}break;case 2:n.mode=17;break;case 3:t.msg="invalid block type",n.mode=30}h>>>=2,u-=2;break;case 14:for(h>>>=7&u,u-=7&u;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if((65535&h)!=(h>>>16^65535)){t.msg="invalid stored block lengths",n.mode=30;break}if(n.length=65535&h,h=0,u=0,n.mode=15,6===e)break t;case 15:n.mode=16;case 16:if(f=n.length){if(f>s&&(f=s),f>l&&(f=l),0===f)break t;ua.arraySet(i,r,o,f,a),s-=f,o+=f,l-=f,a+=f,n.length-=f;break}n.mode=12;break;case 17:for(;u<14;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(n.nlen=257+(31&h),h>>>=5,u-=5,n.ndist=1+(31&h),h>>>=5,u-=5,n.ncode=4+(15&h),h>>>=4,u-=4,n.nlen>286||n.ndist>30){t.msg="too many length or distance symbols",n.mode=30;break}n.have=0,n.mode=18;case 18:for(;n.have<n.ncode;){for(;u<3;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.lens[P[n.have++]]=7&h,h>>>=3,u-=3}for(;n.have<19;)n.lens[P[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,S={bits:n.lenbits},F=Bs(0,n.lens,0,19,n.lencode,0,n.work,S),n.lenbits=S.bits,F){t.msg="invalid code lengths set",n.mode=30;break}n.have=0,n.mode=19;case 19:for(;n.have<n.nlen+n.ndist;){for(;y=(A=n.lencode[h&(1<<n.lenbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(m<16)h>>>=v,u-=v,n.lens[n.have++]=m;else{if(16===m){for(C=v+2;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h>>>=v,u-=v,0===n.have){t.msg="invalid bit length repeat",n.mode=30;break}k=n.lens[n.have-1],f=3+(3&h),h>>>=2,u-=2}else if(17===m){for(C=v+3;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}u-=v,k=0,f=3+(7&(h>>>=v)),h>>>=3,u-=3}else{for(C=v+7;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}u-=v,k=0,f=11+(127&(h>>>=v)),h>>>=7,u-=7}if(n.have+f>n.nlen+n.ndist){t.msg="invalid bit length repeat",n.mode=30;break}for(;f--;)n.lens[n.have++]=k}}if(30===n.mode)break;if(0===n.lens[256]){t.msg="invalid code -- missing end-of-block",n.mode=30;break}if(n.lenbits=9,S={bits:n.lenbits},F=Bs(1,n.lens,0,n.nlen,n.lencode,0,n.work,S),n.lenbits=S.bits,F){t.msg="invalid literal/lengths set",n.mode=30;break}if(n.distbits=6,n.distcode=n.distdyn,S={bits:n.distbits},F=Bs(2,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,S),n.distbits=S.bits,F){t.msg="invalid distances set",n.mode=30;break}if(n.mode=20,6===e)break t;case 20:n.mode=21;case 21:if(s>=6&&l>=258){t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,Ps(t,d),a=t.next_out,i=t.output,l=t.avail_out,o=t.next_in,r=t.input,s=t.avail_in,h=n.hold,u=n.bits,12===n.mode&&(n.back=-1);break}for(n.back=0;y=(A=n.lencode[h&(1<<n.lenbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(y&&0==(240&y)){for(b=v,w=y,x=m;y=(A=n.lencode[x+((h&(1<<b+w)-1)>>b)])>>>16&255,m=65535&A,!(b+(v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}h>>>=b,u-=b,n.back+=b}if(h>>>=v,u-=v,n.back+=v,n.length=m,0===y){n.mode=26;break}if(32&y){n.back=-1,n.mode=12;break}if(64&y){t.msg="invalid literal/length code",n.mode=30;break}n.extra=15&y,n.mode=22;case 22:if(n.extra){for(C=n.extra;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.length+=h&(1<<n.extra)-1,h>>>=n.extra,u-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=23;case 23:for(;y=(A=n.distcode[h&(1<<n.distbits)-1])>>>16&255,m=65535&A,!((v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(0==(240&y)){for(b=v,w=y,x=m;y=(A=n.distcode[x+((h&(1<<b+w)-1)>>b)])>>>16&255,m=65535&A,!(b+(v=A>>>24)<=u);){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}h>>>=b,u-=b,n.back+=b}if(h>>>=v,u-=v,n.back+=v,64&y){t.msg="invalid distance code",n.mode=30;break}n.offset=m,n.extra=15&y,n.mode=24;case 24:if(n.extra){for(C=n.extra;u<C;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}n.offset+=h&(1<<n.extra)-1,h>>>=n.extra,u-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){t.msg="invalid distance too far back",n.mode=30;break}n.mode=25;case 25:if(0===l)break t;if(f=d-l,n.offset>f){if((f=n.offset-f)>n.whave&&n.sane){t.msg="invalid distance too far back",n.mode=30;break}f>n.wnext?(f-=n.wnext,p=n.wsize-f):p=n.wnext-f,f>n.length&&(f=n.length),g=n.window}else g=i,p=a-n.offset,f=n.length;f>l&&(f=l),l-=f,n.length-=f;do{i[a++]=g[p++]}while(--f);0===n.length&&(n.mode=21);break;case 26:if(0===l)break t;i[a++]=n.length,l--,n.mode=21;break;case 27:if(n.wrap){for(;u<32;){if(0===s)break t;s--,h|=r[o++]<<u,u+=8}if(d-=l,t.total_out+=d,n.total+=d,d&&(t.adler=n.check=n.flags?_a(n.check,i,d,a-d):Ka(n.check,i,d,a-d)),d=l,(n.flags?h:Ns(h))!==n.check){t.msg="incorrect data check",n.mode=30;break}h=0,u=0}n.mode=28;case 28:if(n.wrap&&n.flags){for(;u<32;){if(0===s)break t;s--,h+=r[o++]<<u,u+=8}if(h!==(4294967295&n.total)){t.msg="incorrect length check",n.mode=30;break}h=0,u=0}n.mode=29;case 29:F=1;break t;case 30:F=-3;break t;case 31:return-4;case 32:default:return-2}return t.next_out=a,t.avail_out=l,t.next_in=o,t.avail_in=s,n.hold=h,n.bits=u,(n.wsize||d!==t.avail_out&&n.mode<30&&(n.mode<27||4!==e))&&Ks(t,t.output,t.next_out,d-t.avail_out),c-=t.avail_in,d-=t.avail_out,t.total_in+=c,t.total_out+=d,n.total+=d,n.wrap&&d&&(t.adler=n.check=n.flags?_a(n.check,i,d,t.next_out-d):Ka(n.check,i,d,t.next_out-d)),t.data_type=n.bits+(n.last?64:0)+(12===n.mode?128:0)+(20===n.mode||15===n.mode?256:0),(0===c&&0===d||4===e)&&0===F&&(F=-5),F},inflateEnd:function(t){if(!t||!t.state)return-2;var e=t.state;return e.window&&(e.window=null),t.state=null,0},inflateGetHeader:function(t,e){var n;return t&&t.state?0==(2&(n=t.state).wrap)?-2:(n.head=e,e.done=!1,0):-2},inflateSetDictionary:function(t,e){var n,r=e.length;return t&&t.state?0!==(n=t.state).wrap&&11!==n.mode?-2:11===n.mode&&Ka(1,e,r,0)!==n.check?-3:Ks(t,e,r,r)?(n.mode=31,-4):(n.havedict=1,0):-2},inflateInfo:"pako inflate (from Nodeca project)"},Hs={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8};var _s=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1},Xs=Object.prototype.toString;function Zs(t){if(!(this instanceof Zs))return new Zs(t);this.options=ua.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,0===e.windowBits&&(e.windowBits=-15)),!(e.windowBits>=0&&e.windowBits<16)||t&&t.windowBits||(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&0==(15&e.windowBits)&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Fs,this.strm.avail_out=0;var n=Gs.inflateInit2(this.strm,e.windowBits);if(n!==Hs.Z_OK)throw new Error(Xa[n]);if(this.header=new _s,Gs.inflateGetHeader(this.strm,this.header),e.dictionary&&("string"==typeof e.dictionary?e.dictionary=ms(e.dictionary):"[object ArrayBuffer]"===Xs.call(e.dictionary)&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(n=Gs.inflateSetDictionary(this.strm,e.dictionary))!==Hs.Z_OK))throw new Error(Xa[n])}function Ys(t,e){var n=new Zs(e);if(n.push(t,!0),n.err)throw n.msg||Xa[n.err];return n.result}Zs.prototype.push=function(t,e){var n,r,i,o,a,s=this.strm,l=this.options.chunkSize,h=this.options.dictionary,u=!1;if(this.ended)return!1;r=e===~~e?e:!0===e?Hs.Z_FINISH:Hs.Z_NO_FLUSH,"string"==typeof t?s.input=ws(t):"[object ArrayBuffer]"===Xs.call(t)?s.input=new Uint8Array(t):s.input=t,s.next_in=0,s.avail_in=s.input.length;do{if(0===s.avail_out&&(s.output=new ua.Buf8(l),s.next_out=0,s.avail_out=l),(n=Gs.inflate(s,Hs.Z_NO_FLUSH))===Hs.Z_NEED_DICT&&h&&(n=Gs.inflateSetDictionary(this.strm,h)),n===Hs.Z_BUF_ERROR&&!0===u&&(n=Hs.Z_OK,u=!1),n!==Hs.Z_STREAM_END&&n!==Hs.Z_OK)return this.onEnd(n),this.ended=!0,!1;s.next_out&&(0!==s.avail_out&&n!==Hs.Z_STREAM_END&&(0!==s.avail_in||r!==Hs.Z_FINISH&&r!==Hs.Z_SYNC_FLUSH)||("string"===this.options.to?(i=ks(s.output,s.next_out),o=s.next_out-i,a=xs(s.output,i),s.next_out=o,s.avail_out=l-o,o&&ua.arraySet(s.output,s.output,i,o,0),this.onData(a)):this.onData(ua.shrinkBuf(s.output,s.next_out)))),0===s.avail_in&&0===s.avail_out&&(u=!0)}while((s.avail_in>0||0===s.avail_out)&&n!==Hs.Z_STREAM_END);return n===Hs.Z_STREAM_END&&(r=Hs.Z_FINISH),r===Hs.Z_FINISH?(n=Gs.inflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===Hs.Z_OK):r!==Hs.Z_SYNC_FLUSH||(this.onEnd(Hs.Z_OK),s.avail_out=0,!0)},Zs.prototype.onData=function(t){this.chunks.push(t)},Zs.prototype.onEnd=function(t){t===Hs.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=ua.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var Js={Inflate:Zs,inflate:Ys,inflateRaw:function(t,e){return(e=e||{}).raw=!0,Ys(t,e)},ungzip:Ys},Qs={};(0,ua.assign)(Qs,Ts,Js,Hs);var $s,tl,el,nl=Qs,rl={};rl.toRGBA8=function(t){var e=t.width,n=t.height;if(null==t.tabs.acTL)return[rl.toRGBA8.decodeImage(t.data,e,n,t).buffer];var r=[];null==t.frames[0].data&&(t.frames[0].data=t.data);for(var i=e*n*4,o=new Uint8Array(i),a=new Uint8Array(i),s=new Uint8Array(i),l=0;l<t.frames.length;l++){var h=t.frames[l],u=h.rect.x,c=h.rect.y,d=h.rect.width,f=h.rect.height,p=rl.toRGBA8.decodeImage(h.data,d,f,t);if(0!=l)for(var g=0;g<i;g++)s[g]=o[g];if(0==h.blend?rl._copyTile(p,d,f,o,e,n,u,c,0):1==h.blend&&rl._copyTile(p,d,f,o,e,n,u,c,1),r.push(o.buffer.slice(0)),0==h.dispose);else if(1==h.dispose)rl._copyTile(a,d,f,o,e,n,u,c,0);else if(2==h.dispose)for(g=0;g<i;g++)o[g]=s[g]}return r},rl.toRGBA8.decodeImage=function(t,e,n,r){var i=e*n,o=rl.decode._getBPP(r),a=Math.ceil(e*o/8),s=new Uint8Array(4*i),l=new Uint32Array(s.buffer),h=r.ctype,u=r.depth,c=rl._bin.readUshort;if(6==h){var d=i<<2;if(8==u)for(var f=0;f<d;f+=4)s[f]=t[f],s[f+1]=t[f+1],s[f+2]=t[f+2],s[f+3]=t[f+3];if(16==u)for(f=0;f<d;f++)s[f]=t[f<<1]}else if(2==h){var p=r.tabs.tRNS;if(null==p){if(8==u)for(f=0;f<i;f++){var g=3*f;l[f]=255<<24|t[g+2]<<16|t[g+1]<<8|t[g]}if(16==u)for(f=0;f<i;f++){g=6*f;l[f]=255<<24|t[g+4]<<16|t[g+2]<<8|t[g]}}else{var v=p[0],y=p[1],m=p[2];if(8==u)for(f=0;f<i;f++){var b=f<<2;g=3*f;l[f]=255<<24|t[g+2]<<16|t[g+1]<<8|t[g],t[g]==v&&t[g+1]==y&&t[g+2]==m&&(s[b+3]=0)}if(16==u)for(f=0;f<i;f++){b=f<<2,g=6*f;l[f]=255<<24|t[g+4]<<16|t[g+2]<<8|t[g],c(t,g)==v&&c(t,g+2)==y&&c(t,g+4)==m&&(s[b+3]=0)}}}else if(3==h){var w=r.tabs.PLTE,x=r.tabs.tRNS,k=x?x.length:0;if(1==u)for(var F=0;F<n;F++){var S=F*a,C=F*e;for(f=0;f<e;f++){b=C+f<<2;var A=3*(T=t[S+(f>>3)]>>7-((7&f)<<0)&1);s[b]=w[A],s[b+1]=w[A+1],s[b+2]=w[A+2],s[b+3]=T<k?x[T]:255}}if(2==u)for(F=0;F<n;F++)for(S=F*a,C=F*e,f=0;f<e;f++){b=C+f<<2,A=3*(T=t[S+(f>>2)]>>6-((3&f)<<1)&3);s[b]=w[A],s[b+1]=w[A+1],s[b+2]=w[A+2],s[b+3]=T<k?x[T]:255}if(4==u)for(F=0;F<n;F++)for(S=F*a,C=F*e,f=0;f<e;f++){b=C+f<<2,A=3*(T=t[S+(f>>1)]>>4-((1&f)<<2)&15);s[b]=w[A],s[b+1]=w[A+1],s[b+2]=w[A+2],s[b+3]=T<k?x[T]:255}if(8==u)for(f=0;f<i;f++){var T;b=f<<2,A=3*(T=t[f]);s[b]=w[A],s[b+1]=w[A+1],s[b+2]=w[A+2],s[b+3]=T<k?x[T]:255}}else if(4==h){if(8==u)for(f=0;f<i;f++){b=f<<2;var P=t[z=f<<1];s[b]=P,s[b+1]=P,s[b+2]=P,s[b+3]=t[z+1]}if(16==u)for(f=0;f<i;f++){var z;b=f<<2,P=t[z=f<<2];s[b]=P,s[b+1]=P,s[b+2]=P,s[b+3]=t[z+2]}}else if(0==h)for(v=r.tabs.tRNS?r.tabs.tRNS:-1,F=0;F<n;F++){var R=F*a,O=F*e;if(1==u)for(var D=0;D<e;D++){var B=(P=255*(t[R+(D>>>3)]>>>7-(7&D)&1))==255*v?0:255;l[O+D]=B<<24|P<<16|P<<8|P}else if(2==u)for(D=0;D<e;D++){B=(P=85*(t[R+(D>>>2)]>>>6-((3&D)<<1)&3))==85*v?0:255;l[O+D]=B<<24|P<<16|P<<8|P}else if(4==u)for(D=0;D<e;D++){B=(P=17*(t[R+(D>>>1)]>>>4-((1&D)<<2)&15))==17*v?0:255;l[O+D]=B<<24|P<<16|P<<8|P}else if(8==u)for(D=0;D<e;D++){B=(P=t[R+D])==v?0:255;l[O+D]=B<<24|P<<16|P<<8|P}else if(16==u)for(D=0;D<e;D++){P=t[R+(D<<1)],B=c(t,R+(D<<f))==v?0:255;l[O+D]=B<<24|P<<16|P<<8|P}}return s},rl.decode=function(t){for(var e,n=new Uint8Array(t),r=8,i=rl._bin,o=i.readUshort,a=i.readUint,s={tabs:{},frames:[]},l=new Uint8Array(n.length),h=0,u=0,c=[137,80,78,71,13,10,26,10],d=0;d<8;d++)if(n[d]!=c[d])throw"The input is not a PNG file!";for(;r<n.length;){var f=i.readUint(n,r);r+=4;var p=i.readASCII(n,r,4);if(r+=4,"IHDR"==p)rl.decode._IHDR(n,r,s);else if("IDAT"==p){for(d=0;d<f;d++)l[h+d]=n[r+d];h+=f}else if("acTL"==p)s.tabs[p]={num_frames:a(n,r),num_plays:a(n,r+4)},e=new Uint8Array(n.length);else if("fcTL"==p){var g;if(0!=u)(g=s.frames[s.frames.length-1]).data=rl.decode._decompress(s,e.slice(0,u),g.rect.width,g.rect.height),u=0;var v={x:a(n,r+12),y:a(n,r+16),width:a(n,r+4),height:a(n,r+8)},y=o(n,r+22);y=o(n,r+20)/(0==y?100:y);var m={rect:v,delay:Math.round(1e3*y),dispose:n[r+24],blend:n[r+25]};s.frames.push(m)}else if("fdAT"==p){for(d=0;d<f-4;d++)e[u+d]=n[r+d+4];u+=f-4}else if("pHYs"==p)s.tabs[p]=[i.readUint(n,r),i.readUint(n,r+4),n[r+8]];else if("cHRM"==p){s.tabs[p]=[];for(d=0;d<8;d++)s.tabs[p].push(i.readUint(n,r+4*d))}else if("tEXt"==p){null==s.tabs[p]&&(s.tabs[p]={});var b=i.nextZero(n,r),w=i.readASCII(n,r,b-r),x=i.readASCII(n,b+1,r+f-b-1);s.tabs[p][w]=x}else if("iTXt"==p){null==s.tabs[p]&&(s.tabs[p]={});b=0;var k=r;b=i.nextZero(n,k);w=i.readASCII(n,k,b-k);k=b+1,k+=2,b=i.nextZero(n,k);i.readASCII(n,k,b-k);k=b+1,b=i.nextZero(n,k);i.readUTF8(n,k,b-k);k=b+1;x=i.readUTF8(n,k,f-(k-r));s.tabs[p][w]=x}else if("PLTE"==p)s.tabs[p]=i.readBytes(n,r,f);else if("hIST"==p){var F=s.tabs.PLTE.length/3;s.tabs[p]=[];for(d=0;d<F;d++)s.tabs[p].push(o(n,r+2*d))}else if("tRNS"==p)3==s.ctype?s.tabs[p]=i.readBytes(n,r,f):0==s.ctype?s.tabs[p]=o(n,r):2==s.ctype&&(s.tabs[p]=[o(n,r),o(n,r+2),o(n,r+4)]);else if("gAMA"==p)s.tabs[p]=i.readUint(n,r)/1e5;else if("sRGB"==p)s.tabs[p]=n[r];else if("bKGD"==p)0==s.ctype||4==s.ctype?s.tabs[p]=[o(n,r)]:2==s.ctype||6==s.ctype?s.tabs[p]=[o(n,r),o(n,r+2),o(n,r+4)]:3==s.ctype&&(s.tabs[p]=n[r]);else if("IEND"==p)break;r+=f;i.readUint(n,r);r+=4}0!=u&&((g=s.frames[s.frames.length-1]).data=rl.decode._decompress(s,e.slice(0,u),g.rect.width,g.rect.height),u=0);return s.data=rl.decode._decompress(s,l,s.width,s.height),delete s.compress,delete s.interlace,delete s.filter,s},rl.decode._decompress=function(t,e,n,r){var i=rl.decode._getBPP(t),o=Math.ceil(n*i/8),a=new Uint8Array((o+1+t.interlace)*r);return e=rl.decode._inflate(e,a),0==t.interlace?e=rl.decode._filterZero(e,t,0,n,r):1==t.interlace&&(e=rl.decode._readInterlace(e,t)),e},rl.decode._inflate=function(t,e){return rl.inflateRaw(new Uint8Array(t.buffer,2,t.length-6),e)},rl.inflateRaw=((el={}).H={},el.H.N=function(t,e){var n,r,i=Uint8Array,o=0,a=0,s=0,l=0,h=0,u=0,c=0,d=0,f=0;if(3==t[0]&&0==t[1])return e||new i(0);var p=el.H,g=p.b,v=p.e,y=p.R,m=p.n,b=p.A,w=p.Z,x=p.m,k=null==e;for(k&&(e=new i(t.length>>>2<<3));0==o;)if(o=g(t,f,1),a=g(t,f+1,2),f+=3,0!=a){if(k&&(e=el.H.W(e,d+(1<<17))),1==a&&(n=x.J,r=x.h,u=511,c=31),2==a){s=v(t,f,5)+257,l=v(t,f+5,5)+1,h=v(t,f+10,4)+4,f+=14;for(var F=1,S=0;S<38;S+=2)x.Q[S]=0,x.Q[S+1]=0;for(S=0;S<h;S++){var C=v(t,f+3*S,3);x.Q[1+(x.X[S]<<1)]=C,C>F&&(F=C)}f+=3*h,m(x.Q,F),b(x.Q,F,x.u),n=x.w,r=x.d,f=y(x.u,(1<<F)-1,s+l,t,f,x.v);var A=p.V(x.v,0,s,x.C);u=(1<<A)-1;var T=p.V(x.v,s,l,x.D);c=(1<<T)-1,m(x.C,A),b(x.C,A,n),m(x.D,T),b(x.D,T,r)}for(;;){var P=n[w(t,f)&u];f+=15&P;var z=P>>>4;if(z>>>8==0)e[d++]=z;else{if(256==z)break;var R=d+z-254;if(z>264){var O=x.q[z-257];R=d+(O>>>3)+v(t,f,7&O),f+=7&O}var D=r[w(t,f)&c];f+=15&D;var B=D>>>4,N=x.c[B],E=(N>>>4)+g(t,f,15&N);for(f+=15&N;d<R;)e[d]=e[d++-E],e[d]=e[d++-E],e[d]=e[d++-E],e[d]=e[d++-E];d=R}}}else{0!=(7&f)&&(f+=8-(7&f));var j=4+(f>>>3),M=t[j-4]|t[j-3]<<8;k&&(e=el.H.W(e,d+M)),e.set(new i(t.buffer,t.byteOffset+j,M),d),f=j+M<<3,d+=M}return e.length==d?e:e.slice(0,d)},el.H.W=function(t,e){var n=t.length;if(e<=n)return t;var r=new Uint8Array(n<<1);return r.set(t,0),r},el.H.R=function(t,e,n,r,i,o){for(var a=el.H.e,s=el.H.Z,l=0;l<n;){var h=t[s(r,i)&e];i+=15&h;var u=h>>>4;if(u<=15)o[l]=u,l++;else{var c=0,d=0;16==u?(d=3+a(r,i,2),i+=2,c=o[l-1]):17==u?(d=3+a(r,i,3),i+=3):18==u&&(d=11+a(r,i,7),i+=7);for(var f=l+d;l<f;)o[l]=c,l++}}return i},el.H.V=function(t,e,n,r){for(var i=0,o=0,a=r.length>>>1;o<n;){var s=t[o+e];r[o<<1]=0,r[1+(o<<1)]=s,s>i&&(i=s),o++}for(;o<a;)r[o<<1]=0,r[1+(o<<1)]=0,o++;return i},el.H.n=function(t,e){for(var n,r,i,o,a=el.H.m,s=t.length,l=a.j,h=0;h<=e;h++)l[h]=0;for(h=1;h<s;h+=2)l[t[h]]++;var u=a.K;for(n=0,l[0]=0,r=1;r<=e;r++)n=n+l[r-1]<<1,u[r]=n;for(i=0;i<s;i+=2)0!=(o=t[i+1])&&(t[i]=u[o],u[o]++)},el.H.A=function(t,e,n){for(var r=t.length,i=el.H.m.r,o=0;o<r;o+=2)if(0!=t[o+1])for(var a=o>>1,s=t[o+1],l=a<<4|s,h=e-s,u=t[o]<<h,c=u+(1<<h);u!=c;)n[i[u]>>>15-e]=l,u++},el.H.l=function(t,e){for(var n=el.H.m.r,r=15-e,i=0;i<t.length;i+=2){var o=t[i]<<e-t[i+1];t[i]=n[o]>>>r}},el.H.M=function(t,e,n){n<<=7&e;var r=e>>>3;t[r]|=n,t[r+1]|=n>>>8},el.H.I=function(t,e,n){n<<=7&e;var r=e>>>3;t[r]|=n,t[r+1]|=n>>>8,t[r+2]|=n>>>16},el.H.e=function(t,e,n){return(t[e>>>3]|t[1+(e>>>3)]<<8)>>>(7&e)&(1<<n)-1},el.H.b=function(t,e,n){return(t[e>>>3]|t[1+(e>>>3)]<<8|t[2+(e>>>3)]<<16)>>>(7&e)&(1<<n)-1},el.H.Z=function(t,e){return(t[e>>>3]|t[1+(e>>>3)]<<8|t[2+(e>>>3)]<<16)>>>(7&e)},el.H.i=function(t,e){return(t[e>>>3]|t[1+(e>>>3)]<<8|t[2+(e>>>3)]<<16|t[3+(e>>>3)]<<24)>>>(7&e)},el.H.m=($s=Uint16Array,tl=Uint32Array,{K:new $s(16),j:new $s(16),X:[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],S:[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,999,999,999],T:[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0],q:new $s(32),p:[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,65535,65535],z:[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0],c:new tl(32),J:new $s(512),_:[],h:new $s(32),$:[],w:new $s(32768),C:[],v:[],d:new $s(32768),D:[],u:new $s(512),Q:[],r:new $s(32768),s:new tl(286),Y:new tl(30),a:new tl(19),t:new tl(15e3),k:new $s(65536),g:new $s(32768)}),function(){for(var t=el.H.m,e=0;e<32768;e++){var n=e;n=(4278255360&(n=(4042322160&(n=(3435973836&(n=(2863311530&n)>>>1|(1431655765&n)<<1))>>>2|(858993459&n)<<2))>>>4|(252645135&n)<<4))>>>8|(16711935&n)<<8,t.r[e]=(n>>>16|n<<16)>>>17}function r(t,e,n){for(;0!=e--;)t.push(0,n)}for(e=0;e<32;e++)t.q[e]=t.S[e]<<3|t.T[e],t.c[e]=t.p[e]<<4|t.z[e];r(t._,144,8),r(t._,112,9),r(t._,24,7),r(t._,8,8),el.H.n(t._,9),el.H.A(t._,9,t.J),el.H.l(t._,9),r(t.$,32,5),el.H.n(t.$,5),el.H.A(t.$,5,t.h),el.H.l(t.$,5),r(t.Q,19,0),r(t.C,286,0),r(t.D,30,0),r(t.v,320,0)}(),el.H.N),rl.decode._readInterlace=function(t,e){for(var n=e.width,r=e.height,i=rl.decode._getBPP(e),o=i>>3,a=Math.ceil(n*i/8),s=new Uint8Array(r*a),l=0,h=[0,0,4,0,2,0,1],u=[0,4,0,2,0,1,0],c=[8,8,8,4,4,2,2],d=[8,8,4,4,2,2,1],f=0;f<7;){for(var p=c[f],g=d[f],v=0,y=0,m=h[f];m<r;)m+=p,y++;for(var b=u[f];b<n;)b+=g,v++;var w=Math.ceil(v*i/8);rl.decode._filterZero(t,e,l,v,y);for(var x=0,k=h[f];k<r;){for(var F=u[f],S=l+x*w<<3;F<n;){var C;if(1==i)C=(C=t[S>>3])>>7-(7&S)&1,s[k*a+(F>>3)]|=C<<7-((7&F)<<0);if(2==i)C=(C=t[S>>3])>>6-(7&S)&3,s[k*a+(F>>2)]|=C<<6-((3&F)<<1);if(4==i)C=(C=t[S>>3])>>4-(7&S)&15,s[k*a+(F>>1)]|=C<<4-((1&F)<<2);if(i>=8)for(var A=k*a+F*o,T=0;T<o;T++)s[A+T]=t[(S>>3)+T];S+=i,F+=g}x++,k+=p}v*y!=0&&(l+=y*(1+w)),f+=1}return s},rl.decode._getBPP=function(t){return[1,null,3,1,2,null,4][t.ctype]*t.depth},rl.decode._filterZero=function(t,e,n,r,i){var o=rl.decode._getBPP(e),a=Math.ceil(r*o/8),s=rl.decode._paeth;o=Math.ceil(o/8);var l=0,h=1,u=t[n],c=0;if(u>1&&(t[n]=[0,0,1][u-2]),3==u)for(c=o;c<a;c++)t[c+1]=t[c+1]+(t[c+1-o]>>>1)&255;for(var d=0;d<i;d++)if(c=0,0==(u=t[(h=(l=n+d*a)+d+1)-1]))for(;c<a;c++)t[l+c]=t[h+c];else if(1==u){for(;c<o;c++)t[l+c]=t[h+c];for(;c<a;c++)t[l+c]=t[h+c]+t[l+c-o]}else if(2==u)for(;c<a;c++)t[l+c]=t[h+c]+t[l+c-a];else if(3==u){for(;c<o;c++)t[l+c]=t[h+c]+(t[l+c-a]>>>1);for(;c<a;c++)t[l+c]=t[h+c]+(t[l+c-a]+t[l+c-o]>>>1)}else{for(;c<o;c++)t[l+c]=t[h+c]+s(0,t[l+c-a],0);for(;c<a;c++)t[l+c]=t[h+c]+s(t[l+c-o],t[l+c-a],t[l+c-o-a])}return t},rl.decode._paeth=function(t,e,n){var r=t+e-n,i=r-t,o=r-e,a=r-n;return i*i<=o*o&&i*i<=a*a?t:o*o<=a*a?e:n},rl.decode._IHDR=function(t,e,n){var r=rl._bin;n.width=r.readUint(t,e),e+=4,n.height=r.readUint(t,e),e+=4,n.depth=t[e],e++,n.ctype=t[e],e++,n.compress=t[e],e++,n.filter=t[e],e++,n.interlace=t[e],e++},rl._bin={nextZero:function(t,e){for(;0!=t[e];)e++;return e},readUshort:function(t,e){return t[e]<<8|t[e+1]},writeUshort:function(t,e,n){t[e]=n>>8&255,t[e+1]=255&n},readUint:function(t,e){return 16777216*t[e]+(t[e+1]<<16|t[e+2]<<8|t[e+3])},writeUint:function(t,e,n){t[e]=n>>24&255,t[e+1]=n>>16&255,t[e+2]=n>>8&255,t[e+3]=255&n},readASCII:function(t,e,n){for(var r="",i=0;i<n;i++)r+=String.fromCharCode(t[e+i]);return r},writeASCII:function(t,e,n){for(var r=0;r<n.length;r++)t[e+r]=n.charCodeAt(r)},readBytes:function(t,e,n){for(var r=[],i=0;i<n;i++)r.push(t[e+i]);return r},pad:function(t){return t.length<2?"0"+t:t},readUTF8:function(t,e,n){for(var r,i="",o=0;o<n;o++)i+="%"+rl._bin.pad(t[e+o].toString(16));try{r=decodeURIComponent(i)}catch(r){return rl._bin.readASCII(t,e,n)}return r}},rl._copyTile=function(t,e,n,r,i,o,a,s,l){for(var h=Math.min(e,i),u=Math.min(n,o),c=0,d=0,f=0;f<u;f++)for(var p=0;p<h;p++)if(a>=0&&s>=0?(c=f*e+p<<2,d=(s+f)*i+a+p<<2):(c=(-s+f)*e-a+p<<2,d=f*i+p<<2),0==l)r[d]=t[c],r[d+1]=t[c+1],r[d+2]=t[c+2],r[d+3]=t[c+3];else if(1==l){var g=t[c+3]*(1/255),v=t[c]*g,y=t[c+1]*g,m=t[c+2]*g,b=r[d+3]*(1/255),w=r[d]*b,x=r[d+1]*b,k=r[d+2]*b,F=1-g,S=g+b*F,C=0==S?0:1/S;r[d+3]=255*S,r[d+0]=(v+w*F)*C,r[d+1]=(y+x*F)*C,r[d+2]=(m+k*F)*C}else if(2==l){g=t[c+3],v=t[c],y=t[c+1],m=t[c+2],b=r[d+3],w=r[d],x=r[d+1],k=r[d+2];g==b&&v==w&&y==x&&m==k?(r[d]=0,r[d+1]=0,r[d+2]=0,r[d+3]=0):(r[d]=v,r[d+1]=y,r[d+2]=m,r[d+3]=g)}else if(3==l){g=t[c+3],v=t[c],y=t[c+1],m=t[c+2],b=r[d+3],w=r[d],x=r[d+1],k=r[d+2];if(g==b&&v==w&&y==x&&m==k)continue;if(g<220&&b>20)return!1}return!0},rl.encode=function(t,e,n,r,i,o,a){null==r&&(r=0),null==a&&(a=!1);var s=rl.encode.compress(t,e,n,r,[!1,!1,!1,0,a]);return rl.encode.compressPNG(s,-1),rl.encode._main(s,e,n,i,o)},rl.encodeLL=function(t,e,n,r,i,o,a,s){for(var l={ctype:0+(1==r?0:2)+(0==i?0:4),depth:o,frames:[]},h=(r+i)*o,u=h*e,c=0;c<t.length;c++)l.frames.push({rect:{x:0,y:0,width:e,height:n},img:new Uint8Array(t[c]),blend:0,dispose:1,bpp:Math.ceil(h/8),bpl:Math.ceil(u/8)});return rl.encode.compressPNG(l,0,!0),rl.encode._main(l,e,n,a,s)},rl.encode._main=function(t,e,n,r,i){null==i&&(i={});var o=rl.crc.crc,a=rl._bin.writeUint,s=rl._bin.writeUshort,l=rl._bin.writeASCII,h=8,u=t.frames.length>1,c=!1,d=33+(u?20:0);if(null!=i.sRGB&&(d+=13),null!=i.pHYs&&(d+=21),3==t.ctype){for(var f=t.plte.length,p=0;p<f;p++)t.plte[p]>>>24!=255&&(c=!0);d+=8+3*f+4+(c?8+1*f+4:0)}for(var g=0;g<t.frames.length;g++){u&&(d+=38),d+=(S=t.frames[g]).cimg.length+12,0!=g&&(d+=4)}d+=12;var v=new Uint8Array(d),y=[137,80,78,71,13,10,26,10];for(p=0;p<8;p++)v[p]=y[p];if(a(v,h,13),l(v,h+=4,"IHDR"),a(v,h+=4,e),a(v,h+=4,n),v[h+=4]=t.depth,v[++h]=t.ctype,v[++h]=0,v[++h]=0,v[++h]=0,a(v,++h,o(v,h-17,17)),h+=4,null!=i.sRGB&&(a(v,h,1),l(v,h+=4,"sRGB"),v[h+=4]=i.sRGB,a(v,++h,o(v,h-5,5)),h+=4),null!=i.pHYs&&(a(v,h,9),l(v,h+=4,"pHYs"),a(v,h+=4,i.pHYs[0]),a(v,h+=4,i.pHYs[1]),v[h+=4]=i.pHYs[2],a(v,++h,o(v,h-13,13)),h+=4),u&&(a(v,h,8),l(v,h+=4,"acTL"),a(v,h+=4,t.frames.length),a(v,h+=4,null!=i.loop?i.loop:0),a(v,h+=4,o(v,h-12,12)),h+=4),3==t.ctype){a(v,h,3*(f=t.plte.length)),l(v,h+=4,"PLTE"),h+=4;for(p=0;p<f;p++){var m=3*p,b=t.plte[p],w=255&b,x=b>>>8&255,k=b>>>16&255;v[h+m+0]=w,v[h+m+1]=x,v[h+m+2]=k}if(a(v,h+=3*f,o(v,h-3*f-4,3*f+4)),h+=4,c){a(v,h,f),l(v,h+=4,"tRNS"),h+=4;for(p=0;p<f;p++)v[h+p]=t.plte[p]>>>24&255;a(v,h+=f,o(v,h-f-4,f+4)),h+=4}}var F=0;for(g=0;g<t.frames.length;g++){var S=t.frames[g];u&&(a(v,h,26),l(v,h+=4,"fcTL"),a(v,h+=4,F++),a(v,h+=4,S.rect.width),a(v,h+=4,S.rect.height),a(v,h+=4,S.rect.x),a(v,h+=4,S.rect.y),s(v,h+=4,r[g]),s(v,h+=2,1e3),v[h+=2]=S.dispose,v[++h]=S.blend,a(v,++h,o(v,h-30,30)),h+=4);var C=S.cimg;a(v,h,(f=C.length)+(0==g?0:4));var A=h+=4;l(v,h,0==g?"IDAT":"fdAT"),h+=4,0!=g&&(a(v,h,F++),h+=4),v.set(C,h),a(v,h+=f,o(v,A,h-A)),h+=4}return a(v,h,0),l(v,h+=4,"IEND"),a(v,h+=4,o(v,h-4,4)),h+=4,v.buffer},rl.encode.compressPNG=function(t,e,n){for(var r=0;r<t.frames.length;r++){var i=t.frames[r],o=(i.rect.width,i.rect.height),a=new Uint8Array(o*i.bpl+o);i.cimg=rl.encode._filterZero(i.img,o,i.bpp,i.bpl,a,e,n)}},rl.encode.compress=function(t,e,n,r,i){for(var o=i[0],a=i[1],s=i[2],l=i[3],h=i[4],u=6,c=8,d=255,f=0;f<t.length;f++)for(var p=new Uint8Array(t[f]),g=p.length,v=0;v<g;v+=4)d&=p[v+3];var y=255!=d,m=rl.encode.framize(t,e,n,o,a,s),b={},w=[],x=[];if(0!=r){var k=[];for(v=0;v<m.length;v++)k.push(m[v].img.buffer);var F=rl.encode.concatRGBA(k),S=rl.quantize(F,r),C=0,A=new Uint8Array(S.abuf);for(v=0;v<m.length;v++){var T=(G=m[v].img).length;x.push(new Uint8Array(S.inds.buffer,C>>2,T>>2));for(f=0;f<T;f+=4)G[f]=A[C+f],G[f+1]=A[C+f+1],G[f+2]=A[C+f+2],G[f+3]=A[C+f+3];C+=T}for(v=0;v<S.plte.length;v++)w.push(S.plte[v].est.rgba)}else for(f=0;f<m.length;f++){var P=m[f],z=new Uint32Array(P.img.buffer),R=P.rect.width,O=(g=z.length,new Uint8Array(g));x.push(O);for(v=0;v<g;v++){var D=z[v];if(0!=v&&D==z[v-1])O[v]=O[v-1];else if(v>R&&D==z[v-R])O[v]=O[v-R];else{var B=b[D];if(null==B&&(b[D]=B=w.length,w.push(D),w.length>=300))break;O[v]=B}}}var N=w.length;N<=256&&0==h&&(c=N<=2?1:N<=4?2:N<=16?4:8,c=Math.max(c,l));for(f=0;f<m.length;f++){(P=m[f]).rect.x,P.rect.y,R=P.rect.width;var E=P.rect.height,j=P.img,M=(new Uint32Array(j.buffer),4*R),I=4;if(N<=256&&0==h){M=Math.ceil(c*R/8);for(var U=new Uint8Array(M*E),V=x[f],W=0;W<E;W++){v=W*M;var q=W*R;if(8==c)for(var L=0;L<R;L++)U[v+L]=V[q+L];else if(4==c)for(L=0;L<R;L++)U[v+(L>>1)]|=V[q+L]<<4-4*(1&L);else if(2==c)for(L=0;L<R;L++)U[v+(L>>2)]|=V[q+L]<<6-2*(3&L);else if(1==c)for(L=0;L<R;L++)U[v+(L>>3)]|=V[q+L]<<7-1*(7&L)}j=U,u=3,I=1}else if(0==y&&1==m.length){U=new Uint8Array(R*E*3);var K=R*E;for(v=0;v<K;v++){var G,H=4*v;U[G=3*v]=j[H],U[G+1]=j[H+1],U[G+2]=j[H+2]}j=U,u=2,I=3,M=3*R}P.img=j,P.bpl=M,P.bpp=I}return{ctype:u,depth:c,plte:w,frames:m}},rl.encode.framize=function(t,e,n,r,i,o){for(var a=[],s=0;s<t.length;s++){var l,h=new Uint8Array(t[s]),u=new Uint32Array(h.buffer),c=0,d=0,f=e,p=n,g=r?1:0;if(0!=s){for(var v=o||r||1==s||0!=a[s-2].dispose?1:2,y=0,m=1e9,b=0;b<v;b++){for(var w=new Uint8Array(t[s-1-b]),x=new Uint32Array(t[s-1-b]),k=e,F=n,S=-1,C=-1,A=0;A<n;A++)for(var T=0;T<e;T++){u[N=A*e+T]!=x[N]&&(T<k&&(k=T),T>S&&(S=T),A<F&&(F=A),A>C&&(C=A))}-1==S&&(k=F=S=C=0),i&&(1==(1&k)&&k--,1==(1&F)&&F--);var P=(S-k+1)*(C-F+1);P<m&&(m=P,y=b,c=k,d=F,f=S-k+1,p=C-F+1)}w=new Uint8Array(t[s-1-y]);1==y&&(a[s-1].dispose=2),l=new Uint8Array(f*p*4),rl._copyTile(w,e,n,l,f,p,-c,-d,0),1==(g=rl._copyTile(h,e,n,l,f,p,-c,-d,3)?1:0)?rl.encode._prepareDiff(h,e,n,l,{x:c,y:d,width:f,height:p}):rl._copyTile(h,e,n,l,f,p,-c,-d,0)}else l=h.slice(0);a.push({rect:{x:c,y:d,width:f,height:p},img:l,blend:g,dispose:0})}if(r)for(s=0;s<a.length;s++){if(1!=(E=a[s]).blend){var z=E.rect,R=a[s-1].rect,O=Math.min(z.x,R.x),D=Math.min(z.y,R.y),B={x:O,y:D,width:Math.max(z.x+z.width,R.x+R.width)-O,height:Math.max(z.y+z.height,R.y+R.height)-D};a[s-1].dispose=1,s-1!=0&&rl.encode._updateFrame(t,e,n,a,s-1,B,i),rl.encode._updateFrame(t,e,n,a,s,B,i)}}if(1!=t.length)for(var N=0;N<a.length;N++){var E;(E=a[N]).rect.width*E.rect.height}return a},rl.encode._updateFrame=function(t,e,n,r,i,o,a){for(var s=Uint8Array,l=Uint32Array,h=new s(t[i-1]),u=new l(t[i-1]),c=i+1<t.length?new s(t[i+1]):null,d=new s(t[i]),f=new l(d.buffer),p=e,g=n,v=-1,y=-1,m=0;m<o.height;m++)for(var b=0;b<o.width;b++){var w=o.x+b,x=o.y+m,k=x*e+w,F=f[k];0==F||0==r[i-1].dispose&&u[k]==F&&(null==c||0!=c[4*k+3])||(w<p&&(p=w),w>v&&(v=w),x<g&&(g=x),x>y&&(y=x))}-1==v&&(p=g=v=y=0),a&&(1==(1&p)&&p--,1==(1&g)&&g--),o={x:p,y:g,width:v-p+1,height:y-g+1};var S=r[i];S.rect=o,S.blend=1,S.img=new Uint8Array(o.width*o.height*4),0==r[i-1].dispose?(rl._copyTile(h,e,n,S.img,o.width,o.height,-o.x,-o.y,0),rl.encode._prepareDiff(d,e,n,S.img,o)):rl._copyTile(d,e,n,S.img,o.width,o.height,-o.x,-o.y,0)},rl.encode._prepareDiff=function(t,e,n,r,i){rl._copyTile(t,e,n,r,i.width,i.height,-i.x,-i.y,2)},rl.encode._filterZero=function(t,e,n,r,i,o,a){var s,l=[],h=[0,1,2,3,4];-1!=o?h=[o]:(e*r>5e5||1==n)&&(h=[0]),a&&(s={level:0});for(var u=a&&null!=UZIP?UZIP:nl,c=0;c<h.length;c++){for(var d=0;d<e;d++)rl.encode._filterLine(i,t,d,r,n,h[c]);l.push(u.deflate(i,s))}var f,p=1e9;for(c=0;c<l.length;c++)l[c].length<p&&(f=c,p=l[c].length);return l[f]},rl.encode._filterLine=function(t,e,n,r,i,o){var a=n*r,s=a+n,l=rl.decode._paeth;if(t[s]=o,s++,0==o)if(r<500)for(var h=0;h<r;h++)t[s+h]=e[a+h];else t.set(new Uint8Array(e.buffer,a,r),s);else if(1==o){for(h=0;h<i;h++)t[s+h]=e[a+h];for(h=i;h<r;h++)t[s+h]=e[a+h]-e[a+h-i]+256&255}else if(0==n){for(h=0;h<i;h++)t[s+h]=e[a+h];if(2==o)for(h=i;h<r;h++)t[s+h]=e[a+h];if(3==o)for(h=i;h<r;h++)t[s+h]=e[a+h]-(e[a+h-i]>>1)+256&255;if(4==o)for(h=i;h<r;h++)t[s+h]=e[a+h]-l(e[a+h-i],0,0)+256&255}else{if(2==o)for(h=0;h<r;h++)t[s+h]=e[a+h]+256-e[a+h-r]&255;if(3==o){for(h=0;h<i;h++)t[s+h]=e[a+h]+256-(e[a+h-r]>>1)&255;for(h=i;h<r;h++)t[s+h]=e[a+h]+256-(e[a+h-r]+e[a+h-i]>>1)&255}if(4==o){for(h=0;h<i;h++)t[s+h]=e[a+h]+256-l(0,e[a+h-r],0)&255;for(h=i;h<r;h++)t[s+h]=e[a+h]+256-l(e[a+h-i],e[a+h-r],e[a+h-i-r])&255}}},rl.crc={table:function(){for(var t=new Uint32Array(256),e=0;e<256;e++){for(var n=e,r=0;r<8;r++)1&n?n=3988292384^n>>>1:n>>>=1;t[e]=n}return t}(),update:function(t,e,n,r){for(var i=0;i<r;i++)t=rl.crc.table[255&(t^e[n+i])]^t>>>8;return t},crc:function(t,e,n){return 4294967295^rl.crc.update(4294967295,t,e,n)}},rl.quantize=function(t,e){for(var n=new Uint8Array(t),r=n.slice(0),i=new Uint32Array(r.buffer),o=rl.quantize.getKDtree(r,e),a=o[0],s=o[1],l=(rl.quantize.planeDst,n),h=i,u=l.length,c=new Uint8Array(n.length>>2),d=0;d<u;d+=4){var f=l[d]*(1/255),p=l[d+1]*(1/255),g=l[d+2]*(1/255),v=l[d+3]*(1/255),y=rl.quantize.getNearest(a,f,p,g,v);c[d>>2]=y.ind,h[d>>2]=y.est.rgba}return{abuf:r.buffer,inds:c,plte:s}},rl.quantize.getKDtree=function(t,e,n){null==n&&(n=1e-4);var r=new Uint32Array(t.buffer),i={i0:0,i1:t.length,bst:null,est:null,tdst:0,left:null,right:null};i.bst=rl.quantize.stats(t,i.i0,i.i1),i.est=rl.quantize.estats(i.bst);for(var o=[i];o.length<e;){for(var a=0,s=0,l=0;l<o.length;l++)o[l].est.L>a&&(a=o[l].est.L,s=l);if(a<n)break;var h=o[s],u=rl.quantize.splitPixels(t,r,h.i0,h.i1,h.est.e,h.est.eMq255);if(h.i0>=u||h.i1<=u)h.est.L=0;else{var c={i0:h.i0,i1:u,bst:null,est:null,tdst:0,left:null,right:null};c.bst=rl.quantize.stats(t,c.i0,c.i1),c.est=rl.quantize.estats(c.bst);var d={i0:u,i1:h.i1,bst:null,est:null,tdst:0,left:null,right:null};d.bst={R:[],m:[],N:h.bst.N-c.bst.N};for(l=0;l<16;l++)d.bst.R[l]=h.bst.R[l]-c.bst.R[l];for(l=0;l<4;l++)d.bst.m[l]=h.bst.m[l]-c.bst.m[l];d.est=rl.quantize.estats(d.bst),h.left=c,h.right=d,o[s]=c,o.push(d)}}o.sort((function(t,e){return e.bst.N-t.bst.N}));for(l=0;l<o.length;l++)o[l].ind=l;return[i,o]},rl.quantize.getNearest=function(t,e,n,r,i){if(null==t.left)return t.tdst=rl.quantize.dist(t.est.q,e,n,r,i),t;var o=rl.quantize.planeDst(t.est,e,n,r,i),a=t.left,s=t.right;o>0&&(a=t.right,s=t.left);var l=rl.quantize.getNearest(a,e,n,r,i);if(l.tdst<=o*o)return l;var h=rl.quantize.getNearest(s,e,n,r,i);return h.tdst<l.tdst?h:l},rl.quantize.planeDst=function(t,e,n,r,i){var o=t.e;return o[0]*e+o[1]*n+o[2]*r+o[3]*i-t.eMq},rl.quantize.dist=function(t,e,n,r,i){var o=e-t[0],a=n-t[1],s=r-t[2],l=i-t[3];return o*o+a*a+s*s+l*l},rl.quantize.splitPixels=function(t,e,n,r,i,o){var a=rl.quantize.vecDot;for(r-=4;n<r;){for(;a(t,n,i)<=o;)n+=4;for(;a(t,r,i)>o;)r-=4;if(n>=r)break;var s=e[n>>2];e[n>>2]=e[r>>2],e[r>>2]=s,n+=4,r-=4}for(;a(t,n,i)>o;)n-=4;return n+4},rl.quantize.vecDot=function(t,e,n){return t[e]*n[0]+t[e+1]*n[1]+t[e+2]*n[2]+t[e+3]*n[3]},rl.quantize.stats=function(t,e,n){for(var r=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],i=[0,0,0,0],o=n-e>>2,a=e;a<n;a+=4){var s=t[a]*(1/255),l=t[a+1]*(1/255),h=t[a+2]*(1/255),u=t[a+3]*(1/255);i[0]+=s,i[1]+=l,i[2]+=h,i[3]+=u,r[0]+=s*s,r[1]+=s*l,r[2]+=s*h,r[3]+=s*u,r[5]+=l*l,r[6]+=l*h,r[7]+=l*u,r[10]+=h*h,r[11]+=h*u,r[15]+=u*u}return r[4]=r[1],r[8]=r[2],r[9]=r[6],r[12]=r[3],r[13]=r[7],r[14]=r[11],{R:r,m:i,N:o}},rl.quantize.estats=function(t){var e=t.R,n=t.m,r=t.N,i=n[0],o=n[1],a=n[2],s=n[3],l=0==r?0:1/r,h=[e[0]-i*i*l,e[1]-i*o*l,e[2]-i*a*l,e[3]-i*s*l,e[4]-o*i*l,e[5]-o*o*l,e[6]-o*a*l,e[7]-o*s*l,e[8]-a*i*l,e[9]-a*o*l,e[10]-a*a*l,e[11]-a*s*l,e[12]-s*i*l,e[13]-s*o*l,e[14]-s*a*l,e[15]-s*s*l],u=h,c=rl.M4,d=[.5,.5,.5,.5],f=0,p=0;if(0!=r)for(var g=0;g<10&&(d=c.multVec(u,d),p=Math.sqrt(c.dot(d,d)),d=c.sml(1/p,d),!(Math.abs(p-f)<1e-9));g++)f=p;var v=[i*l,o*l,a*l,s*l];return{Cov:h,q:v,e:d,L:f,eMq255:c.dot(c.sml(255,v),d),eMq:c.dot(d,v),rgba:(Math.round(255*v[3])<<24|Math.round(255*v[2])<<16|Math.round(255*v[1])<<8|Math.round(255*v[0])<<0)>>>0}},rl.M4={multVec:function(t,e){return[t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3],t[4]*e[0]+t[5]*e[1]+t[6]*e[2]+t[7]*e[3],t[8]*e[0]+t[9]*e[1]+t[10]*e[2]+t[11]*e[3],t[12]*e[0]+t[13]*e[1]+t[14]*e[2]+t[15]*e[3]]},dot:function(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]},sml:function(t,e){return[t*e[0],t*e[1],t*e[2],t*e[3]]}},rl.encode.concatRGBA=function(t){for(var e=0,n=0;n<t.length;n++)e+=t[n].byteLength;var r=new Uint8Array(e),i=0;for(n=0;n<t.length;n++){for(var o=new Uint8Array(t[n]),a=o.length,s=0;s<a;s+=4){var l=o[s],h=o[s+1],u=o[s+2],c=o[s+3];0==c&&(l=h=u=0),r[i+s]=l,r[i+s+1]=h,r[i+s+2]=u,r[i+s+3]=c}i+=a}return r.buffer};var il;!function(t){t.Greyscale="Greyscale",t.Truecolour="Truecolour",t.IndexedColour="IndexedColour",t.GreyscaleWithAlpha="GreyscaleWithAlpha",t.TruecolourWithAlpha="TruecolourWithAlpha"}(il||(il={}));var ol,al,sl,ll,hl=function(){function t(t){var e=rl.decode(t),n=rl.toRGBA8(e);if(n.length>1)throw new Error("Animated PNGs are not supported");var r=function(t){for(var e=Math.floor(t.length/4),n=new Uint8Array(3*e),r=new Uint8Array(1*e),i=0,o=0,a=0;i<t.length;)n[o++]=t[i++],n[o++]=t[i++],n[o++]=t[i++],r[a++]=t[i++];return{rgbChannel:n,alphaChannel:r}}(new Uint8Array(n[0])),i=r.rgbChannel,o=r.alphaChannel;this.rgbChannel=i,o.some((function(t){return t<255}))&&(this.alphaChannel=o),this.type=function(t){if(0===t)return il.Greyscale;if(2===t)return il.Truecolour;if(3===t)return il.IndexedColour;if(4===t)return il.GreyscaleWithAlpha;if(6===t)return il.TruecolourWithAlpha;throw new Error("Unknown color type: "+t)}(e.ctype),this.width=e.width,this.height=e.height,this.bitsPerComponent=8}return t.load=function(e){return new t(e)},t}(),ul=function(){function t(t){this.image=t,this.bitsPerComponent=t.bitsPerComponent,this.width=t.width,this.height=t.height,this.colorSpace="DeviceRGB"}return t.for=function(e){return i(this,void 0,void 0,(function(){return o(this,(function(n){return[2,new t(hl.load(e))]}))}))},t.prototype.embedIntoContext=function(t,e){return i(this,void 0,void 0,(function(){var n,r;return o(this,(function(i){return n=this.embedAlphaChannel(t),r=t.flateStream(this.image.rgbChannel,{Type:"XObject",Subtype:"Image",BitsPerComponent:this.image.bitsPerComponent,Width:this.image.width,Height:this.image.height,ColorSpace:this.colorSpace,SMask:n}),e?(t.assign(e,r),[2,e]):[2,t.register(r)]}))}))},t.prototype.embedAlphaChannel=function(t){if(this.image.alphaChannel){var e=t.flateStream(this.image.alphaChannel,{Type:"XObject",Subtype:"Image",Height:this.image.height,Width:this.image.width,BitsPerComponent:this.image.bitsPerComponent,ColorSpace:"DeviceGray",Decode:[0,1]});return t.register(e)}},t}(),cl=function(){function t(t,e,n){this.bytes=t,this.start=e||0,this.pos=this.start,this.end=e&&n?e+n:this.bytes.length}return Object.defineProperty(t.prototype,"length",{get:function(){return this.end-this.start},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"isEmpty",{get:function(){return 0===this.length},enumerable:!1,configurable:!0}),t.prototype.getByte=function(){return this.pos>=this.end?-1:this.bytes[this.pos++]},t.prototype.getUint16=function(){var t=this.getByte(),e=this.getByte();return-1===t||-1===e?-1:(t<<8)+e},t.prototype.getInt32=function(){return(this.getByte()<<24)+(this.getByte()<<16)+(this.getByte()<<8)+this.getByte()},t.prototype.getBytes=function(t,e){void 0===e&&(e=!1);var n=this.bytes,r=this.pos,i=this.end;if(t){var o=r+t;o>i&&(o=i),this.pos=o;a=n.subarray(r,o);return e?new Uint8ClampedArray(a):a}var a=n.subarray(r,i);return e?new Uint8ClampedArray(a):a},t.prototype.peekByte=function(){var t=this.getByte();return this.pos--,t},t.prototype.peekBytes=function(t,e){void 0===e&&(e=!1);var n=this.getBytes(t,e);return this.pos-=n.length,n},t.prototype.skip=function(t){t||(t=1),this.pos+=t},t.prototype.reset=function(){this.pos=this.start},t.prototype.moveStart=function(){this.start=this.pos},t.prototype.makeSubStream=function(e,n){return new t(this.bytes,e,n)},t.prototype.decode=function(){return this.bytes},t}(),dl=new Uint8Array(0),fl=function(){function t(t){if(this.pos=0,this.bufferLength=0,this.eof=!1,this.buffer=dl,this.minBufferLength=512,t)for(;this.minBufferLength<t;)this.minBufferLength*=2}return Object.defineProperty(t.prototype,"isEmpty",{get:function(){for(;!this.eof&&0===this.bufferLength;)this.readBlock();return 0===this.bufferLength},enumerable:!1,configurable:!0}),t.prototype.getByte=function(){for(var t=this.pos;this.bufferLength<=t;){if(this.eof)return-1;this.readBlock()}return this.buffer[this.pos++]},t.prototype.getUint16=function(){var t=this.getByte(),e=this.getByte();return-1===t||-1===e?-1:(t<<8)+e},t.prototype.getInt32=function(){return(this.getByte()<<24)+(this.getByte()<<16)+(this.getByte()<<8)+this.getByte()},t.prototype.getBytes=function(t,e){var n;void 0===e&&(e=!1);var r=this.pos;if(t){for(this.ensureBuffer(r+t),n=r+t;!this.eof&&this.bufferLength<n;)this.readBlock();var i=this.bufferLength;n>i&&(n=i)}else{for(;!this.eof;)this.readBlock();n=this.bufferLength}this.pos=n;var o=this.buffer.subarray(r,n);return!e||o instanceof Uint8ClampedArray?o:new Uint8ClampedArray(o)},t.prototype.peekByte=function(){var t=this.getByte();return this.pos--,t},t.prototype.peekBytes=function(t,e){void 0===e&&(e=!1);var n=this.getBytes(t,e);return this.pos-=n.length,n},t.prototype.skip=function(t){t||(t=1),this.pos+=t},t.prototype.reset=function(){this.pos=0},t.prototype.makeSubStream=function(t,e){for(var n=t+e;this.bufferLength<=n&&!this.eof;)this.readBlock();return new cl(this.buffer,t,e)},t.prototype.decode=function(){for(;!this.eof;)this.readBlock();return this.buffer.subarray(0,this.bufferLength)},t.prototype.readBlock=function(){throw new Kn(this.constructor.name,"readBlock")},t.prototype.ensureBuffer=function(t){var e=this.buffer;if(t<=e.byteLength)return e;for(var n=this.minBufferLength;n<t;)n*=2;var r=new Uint8Array(n);return r.set(e),this.buffer=r},t}(),pl=function(t){return 32===t||9===t||13===t||10===t},gl=function(t){function e(e,n){var r=t.call(this,n)||this;return r.stream=e,r.input=new Uint8Array(5),n&&(n*=.8),r}return n(e,t),e.prototype.readBlock=function(){for(var t=this.stream,e=t.getByte();pl(e);)e=t.getByte();if(-1!==e&&126!==e){var n,r,i=this.bufferLength;if(122===e){for(n=this.ensureBuffer(i+4),r=0;r<4;++r)n[i+r]=0;this.bufferLength+=4}else{var o=this.input;for(o[0]=e,r=1;r<5;++r){for(e=t.getByte();pl(e);)e=t.getByte();if(o[r]=e,-1===e||126===e)break}if(n=this.ensureBuffer(i+r-1),this.bufferLength+=r-1,r<5){for(;r<5;++r)o[r]=117;this.eof=!0}var a=0;for(r=0;r<5;++r)a=85*a+(o[r]-33);for(r=3;r>=0;--r)n[i+r]=255&a,a>>=8}}else this.eof=!0},e}(fl),vl=function(t){function e(e,n){var r=t.call(this,n)||this;return r.stream=e,r.firstDigit=-1,n&&(n*=.5),r}return n(e,t),e.prototype.readBlock=function(){var t=this.stream.getBytes(8e3);if(t.length){for(var e=t.length+1>>1,n=this.ensureBuffer(this.bufferLength+e),r=this.bufferLength,i=this.firstDigit,o=0,a=t.length;o<a;o++){var s=t[o],l=void 0;if(s>=48&&s<=57)l=15&s;else{if(!(s>=65&&s<=70||s>=97&&s<=102)){if(62===s){this.eof=!0;break}continue}l=9+(15&s)}i<0?i=l:(n[r++]=i<<4|l,i=-1)}i>=0&&this.eof&&(n[r++]=i<<4,i=-1),this.firstDigit=i,this.bufferLength=r}else this.eof=!0},e}(fl),yl=new Int32Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ml=new Int32Array([3,4,5,6,7,8,9,10,65547,65549,65551,65553,131091,131095,131099,131103,196643,196651,196659,196667,262211,262227,262243,262259,327811,327843,327875,327907,258,258,258]),bl=new Int32Array([1,2,3,4,65541,65543,131081,131085,196625,196633,262177,262193,327745,327777,393345,393409,459009,459137,524801,525057,590849,591361,657409,658433,724993,727041,794625,798721,868353,876545]),wl=[new Int32Array([459008,524368,524304,524568,459024,524400,524336,590016,459016,524384,524320,589984,524288,524416,524352,590048,459012,524376,524312,589968,459028,524408,524344,590032,459020,524392,524328,59e4,524296,524424,524360,590064,459010,524372,524308,524572,459026,524404,524340,590024,459018,524388,524324,589992,524292,524420,524356,590056,459014,524380,524316,589976,459030,524412,524348,590040,459022,524396,524332,590008,524300,524428,524364,590072,459009,524370,524306,524570,459025,524402,524338,590020,459017,524386,524322,589988,524290,524418,524354,590052,459013,524378,524314,589972,459029,524410,524346,590036,459021,524394,524330,590004,524298,524426,524362,590068,459011,524374,524310,524574,459027,524406,524342,590028,459019,524390,524326,589996,524294,524422,524358,590060,459015,524382,524318,589980,459031,524414,524350,590044,459023,524398,524334,590012,524302,524430,524366,590076,459008,524369,524305,524569,459024,524401,524337,590018,459016,524385,524321,589986,524289,524417,524353,590050,459012,524377,524313,589970,459028,524409,524345,590034,459020,524393,524329,590002,524297,524425,524361,590066,459010,524373,524309,524573,459026,524405,524341,590026,459018,524389,524325,589994,524293,524421,524357,590058,459014,524381,524317,589978,459030,524413,524349,590042,459022,524397,524333,590010,524301,524429,524365,590074,459009,524371,524307,524571,459025,524403,524339,590022,459017,524387,524323,589990,524291,524419,524355,590054,459013,524379,524315,589974,459029,524411,524347,590038,459021,524395,524331,590006,524299,524427,524363,590070,459011,524375,524311,524575,459027,524407,524343,590030,459019,524391,524327,589998,524295,524423,524359,590062,459015,524383,524319,589982,459031,524415,524351,590046,459023,524399,524335,590014,524303,524431,524367,590078,459008,524368,524304,524568,459024,524400,524336,590017,459016,524384,524320,589985,524288,524416,524352,590049,459012,524376,524312,589969,459028,524408,524344,590033,459020,524392,524328,590001,524296,524424,524360,590065,459010,524372,524308,524572,459026,524404,524340,590025,459018,524388,524324,589993,524292,524420,524356,590057,459014,524380,524316,589977,459030,524412,524348,590041,459022,524396,524332,590009,524300,524428,524364,590073,459009,524370,524306,524570,459025,524402,524338,590021,459017,524386,524322,589989,524290,524418,524354,590053,459013,524378,524314,589973,459029,524410,524346,590037,459021,524394,524330,590005,524298,524426,524362,590069,459011,524374,524310,524574,459027,524406,524342,590029,459019,524390,524326,589997,524294,524422,524358,590061,459015,524382,524318,589981,459031,524414,524350,590045,459023,524398,524334,590013,524302,524430,524366,590077,459008,524369,524305,524569,459024,524401,524337,590019,459016,524385,524321,589987,524289,524417,524353,590051,459012,524377,524313,589971,459028,524409,524345,590035,459020,524393,524329,590003,524297,524425,524361,590067,459010,524373,524309,524573,459026,524405,524341,590027,459018,524389,524325,589995,524293,524421,524357,590059,459014,524381,524317,589979,459030,524413,524349,590043,459022,524397,524333,590011,524301,524429,524365,590075,459009,524371,524307,524571,459025,524403,524339,590023,459017,524387,524323,589991,524291,524419,524355,590055,459013,524379,524315,589975,459029,524411,524347,590039,459021,524395,524331,590007,524299,524427,524363,590071,459011,524375,524311,524575,459027,524407,524343,590031,459019,524391,524327,589999,524295,524423,524359,590063,459015,524383,524319,589983,459031,524415,524351,590047,459023,524399,524335,590015,524303,524431,524367,590079]),9],xl=[new Int32Array([327680,327696,327688,327704,327684,327700,327692,327708,327682,327698,327690,327706,327686,327702,327694,0,327681,327697,327689,327705,327685,327701,327693,327709,327683,327699,327691,327707,327687,327703,327695,0]),5],kl=function(t){function e(e,n){var r=t.call(this,n)||this;r.stream=e;var i=e.getByte(),o=e.getByte();if(-1===i||-1===o)throw new Error("Invalid header in flate stream: "+i+", "+o);if(8!=(15&i))throw new Error("Unknown compression method in flate stream: "+i+", "+o);if(((i<<8)+o)%31!=0)throw new Error("Bad FCHECK in flate stream: "+i+", "+o);if(32&o)throw new Error("FDICT bit set in flate stream: "+i+", "+o);return r.codeSize=0,r.codeBuf=0,r}return n(e,t),e.prototype.readBlock=function(){var t,e,n=this.stream,r=this.getBits(3);if(1&r&&(this.eof=!0),0!==(r>>=1)){var i,o;if(1===r)i=wl,o=xl;else{if(2!==r)throw new Error("Unknown block type in flate stream");var a=this.getBits(5)+257,s=this.getBits(5)+1,l=this.getBits(4)+4,h=new Uint8Array(yl.length),u=void 0;for(u=0;u<l;++u)h[yl[u]]=this.getBits(3);var c=this.generateHuffmanTable(h);e=0,u=0;for(var d=a+s,f=new Uint8Array(d),p=void 0,g=void 0,v=void 0;u<d;){var y=this.getCode(c);if(16===y)p=2,g=3,v=e;else if(17===y)p=3,g=3,v=e=0;else{if(18!==y){f[u++]=e=y;continue}p=7,g=11,v=e=0}for(var m=this.getBits(p)+g;m-- >0;)f[u++]=v}i=this.generateHuffmanTable(f.subarray(0,a)),o=this.generateHuffmanTable(f.subarray(a,d))}for(var b=(t=this.buffer)?t.length:0,w=this.bufferLength;;){var x=this.getCode(i);if(x<256)w+1>=b&&(b=(t=this.ensureBuffer(w+1)).length),t[w++]=x;else{if(256===x)return void(this.bufferLength=w);var k=(x=ml[x-=257])>>16;k>0&&(k=this.getBits(k)),e=(65535&x)+k,x=this.getCode(o),(k=(x=bl[x])>>16)>0&&(k=this.getBits(k));var F=(65535&x)+k;w+e>=b&&(b=(t=this.ensureBuffer(w+e)).length);for(var S=0;S<e;++S,++w)t[w]=t[w-F]}}}else{var C=void 0;if(-1===(C=n.getByte()))throw new Error("Bad block header in flate stream");var A=C;if(-1===(C=n.getByte()))throw new Error("Bad block header in flate stream");if(A|=C<<8,-1===(C=n.getByte()))throw new Error("Bad block header in flate stream");var T=C;if(-1===(C=n.getByte()))throw new Error("Bad block header in flate stream");if((T|=C<<8)!==(65535&~A)&&(0!==A||0!==T))throw new Error("Bad uncompressed block length in flate stream");this.codeBuf=0,this.codeSize=0;var P=this.bufferLength;t=this.ensureBuffer(P+A);var z=P+A;if(this.bufferLength=z,0===A)-1===n.peekByte()&&(this.eof=!0);else for(var R=P;R<z;++R){if(-1===(C=n.getByte())){this.eof=!0;break}t[R]=C}}},e.prototype.getBits=function(t){for(var e,n=this.stream,r=this.codeSize,i=this.codeBuf;r<t;){if(-1===(e=n.getByte()))throw new Error("Bad encoding in flate stream");i|=e<<r,r+=8}return e=i&(1<<t)-1,this.codeBuf=i>>t,this.codeSize=r-=t,e},e.prototype.getCode=function(t){for(var e,n=this.stream,r=t[0],i=t[1],o=this.codeSize,a=this.codeBuf;o<i&&-1!==(e=n.getByte());)a|=e<<o,o+=8;var s=r[a&(1<<i)-1];"number"==typeof r&&console.log("FLATE:",s);var l=s>>16,h=65535&s;if(l<1||o<l)throw new Error("Bad encoding in flate stream");return this.codeBuf=a>>l,this.codeSize=o-l,h},e.prototype.generateHuffmanTable=function(t){var e,n=t.length,r=0;for(e=0;e<n;++e)t[e]>r&&(r=t[e]);for(var i=1<<r,o=new Int32Array(i),a=1,s=0,l=2;a<=r;++a,s<<=1,l<<=1)for(var h=0;h<n;++h)if(t[h]===a){var u=0,c=s;for(e=0;e<a;++e)u=u<<1|1&c,c>>=1;for(e=u;e<i;e+=l)o[e]=a<<16|h;++s}return[o,r]},e}(fl),Fl=function(t){function e(e,n,r){var i=t.call(this,n)||this;i.stream=e,i.cachedData=0,i.bitsCached=0;for(var o={earlyChange:r,codeLength:9,nextCode:258,dictionaryValues:new Uint8Array(4096),dictionaryLengths:new Uint16Array(4096),dictionaryPrevCodes:new Uint16Array(4096),currentSequence:new Uint8Array(4096),currentSequenceLength:0},a=0;a<256;++a)o.dictionaryValues[a]=a,o.dictionaryLengths[a]=1;return i.lzwState=o,i}return n(e,t),e.prototype.readBlock=function(){var t,e,n,r=1024,i=this.lzwState;if(i){var o=i.earlyChange,a=i.nextCode,s=i.dictionaryValues,l=i.dictionaryLengths,h=i.dictionaryPrevCodes,u=i.codeLength,c=i.prevCode,d=i.currentSequence,f=i.currentSequenceLength,p=0,g=this.bufferLength,v=this.ensureBuffer(this.bufferLength+r);for(t=0;t<512;t++){var y=this.readBits(u),m=f>0;if(!y||y<256)d[0]=y,f=1;else{if(!(y>=258)){if(256===y){u=9,a=258,f=0;continue}this.eof=!0,delete this.lzwState;break}if(y<a)for(e=(f=l[y])-1,n=y;e>=0;e--)d[e]=s[n],n=h[n];else d[f++]=d[0]}if(m&&(h[a]=c,l[a]=l[c]+1,s[a]=d[0],u=++a+o&a+o-1?u:0|Math.min(Math.log(a+o)/.6931471805599453+1,12)),c=y,r<(p+=f)){do{r+=512}while(r<p);v=this.ensureBuffer(this.bufferLength+r)}for(e=0;e<f;e++)v[g++]=d[e]}i.nextCode=a,i.codeLength=u,i.prevCode=c,i.currentSequenceLength=f,this.bufferLength=g}},e.prototype.readBits=function(t){for(var e=this.bitsCached,n=this.cachedData;e<t;){var r=this.stream.getByte();if(-1===r)return this.eof=!0,null;n=n<<8|r,e+=8}return this.bitsCached=e-=t,this.cachedData=n,n>>>e&(1<<t)-1},e}(fl),Sl=function(t){function e(e,n){var r=t.call(this,n)||this;return r.stream=e,r}return n(e,t),e.prototype.readBlock=function(){var t=this.stream.getBytes(2);if(!t||t.length<2||128===t[0])this.eof=!0;else{var e,n=this.bufferLength,r=t[0];if(r<128){if((e=this.ensureBuffer(n+r+1))[n++]=t[1],r>0){var i=this.stream.getBytes(r);e.set(i,n),n+=r}}else{r=257-r;var o=t[1];e=this.ensureBuffer(n+r+1);for(var a=0;a<r;a++)e[n++]=o}this.bufferLength=n}},e}(fl),Cl=function(t,e,n){if(e===Fo.of("FlateDecode"))return new kl(t);if(e===Fo.of("LZWDecode")){var r=1;if(n instanceof Co){var i=n.lookup(Fo.of("EarlyChange"));i instanceof co&&(r=i.asNumber())}return new Fl(t,void 0,r)}if(e===Fo.of("ASCII85Decode"))return new gl(t);if(e===Fo.of("ASCIIHexDecode"))return new vl(t);if(e===Fo.of("RunLengthDecode"))return new Sl(t);throw new _n(e.asString())},Al=function(t){var e=t.dict,n=t.contents,r=new cl(n),i=e.lookup(Fo.of("Filter")),o=e.lookup(Fo.of("DecodeParms"));if(i instanceof Fo)r=Cl(r,i,o);else if(i instanceof fo)for(var a=0,s=i.size();a<s;a++)r=Cl(r,i.lookup(a,Fo),o&&o.lookupMaybe(a,Co));else if(i)throw new Hn([Fo,fo],i);return r},Tl=function(){function t(t,e,n){this.page=t;var r=null!=e?e:function(t){var e=t.MediaBox();return{left:0,bottom:0,right:e.lookup(2,co).asNumber()-e.lookup(0,co).asNumber(),top:e.lookup(3,co).asNumber()-e.lookup(1,co).asNumber()}}(t);this.width=r.right-r.left,this.height=r.top-r.bottom,this.boundingBox=r,this.transformationMatrix=null!=n?n:function(t){return[1,0,0,1,-t.left,-t.bottom]}(r)}return t.for=function(e,n,r){return i(this,void 0,void 0,(function(){return o(this,(function(i){return[2,new t(e,n,r)]}))}))},t.prototype.embedIntoContext=function(t,e){return i(this,void 0,void 0,(function(){var n,r,i,a,s,l,h,u,c,d;return o(this,(function(o){if(n=this.page.normalizedEntries(),r=n.Contents,i=n.Resources,!r)throw new Yn;return a=this.decodeContents(r),s=this.boundingBox,l=s.left,h=s.bottom,u=s.right,c=s.top,d=t.flateStream(a,{Type:"XObject",Subtype:"Form",FormType:1,BBox:[l,h,u,c],Matrix:this.transformationMatrix,Resources:i}),e?(t.assign(e,d),[2,e]):[2,t.register(d)]}))}))},t.prototype.decodeContents=function(t){for(var e=Uint8Array.of(mr.Newline),n=[],r=0,i=t.size();r<i;r++){var o=t.lookup(r,Ao),a=void 0;if(o instanceof To)a=Al(o).decode();else{if(!(o instanceof Eo))throw new Jn(o);a=o.getUnencodedContents()}n.push(a,e)}return M.apply(void 0,n)},t}(),Pl=function(t,e){if(void 0!==t)return e[t]};(ol=t.NonFullScreenPageMode||(t.NonFullScreenPageMode={})).UseNone="UseNone",ol.UseOutlines="UseOutlines",ol.UseThumbs="UseThumbs",ol.UseOC="UseOC",(al=t.ReadingDirection||(t.ReadingDirection={})).L2R="L2R",al.R2L="R2L",(sl=t.PrintScaling||(t.PrintScaling={})).None="None",sl.AppDefault="AppDefault",(ll=t.Duplex||(t.Duplex={})).Simplex="Simplex",ll.DuplexFlipShortEdge="DuplexFlipShortEdge",ll.DuplexFlipLongEdge="DuplexFlipLongEdge";var zl,Rl,Ol,Dl,Bl=function(){function e(t){this.dict=t}return e.prototype.lookupBool=function(t){var e=this.dict.lookup(Fo.of(t));if(e instanceof go)return e},e.prototype.lookupName=function(t){var e=this.dict.lookup(Fo.of(t));if(e instanceof Fo)return e},e.prototype.HideToolbar=function(){return this.lookupBool("HideToolbar")},e.prototype.HideMenubar=function(){return this.lookupBool("HideMenubar")},e.prototype.HideWindowUI=function(){return this.lookupBool("HideWindowUI")},e.prototype.FitWindow=function(){return this.lookupBool("FitWindow")},e.prototype.CenterWindow=function(){return this.lookupBool("CenterWindow")},e.prototype.DisplayDocTitle=function(){return this.lookupBool("DisplayDocTitle")},e.prototype.NonFullScreenPageMode=function(){return this.lookupName("NonFullScreenPageMode")},e.prototype.Direction=function(){return this.lookupName("Direction")},e.prototype.PrintScaling=function(){return this.lookupName("PrintScaling")},e.prototype.Duplex=function(){return this.lookupName("Duplex")},e.prototype.PickTrayByPDFSize=function(){return this.lookupBool("PickTrayByPDFSize")},e.prototype.PrintPageRange=function(){var t=this.dict.lookup(Fo.of("PrintPageRange"));if(t instanceof fo)return t},e.prototype.NumCopies=function(){var t=this.dict.lookup(Fo.of("NumCopies"));if(t instanceof co)return t},e.prototype.getHideToolbar=function(){var t,e;return null!==(e=null===(t=this.HideToolbar())||void 0===t?void 0:t.asBoolean())&&void 0!==e&&e},e.prototype.getHideMenubar=function(){var t,e;return null!==(e=null===(t=this.HideMenubar())||void 0===t?void 0:t.asBoolean())&&void 0!==e&&e},e.prototype.getHideWindowUI=function(){var t,e;return null!==(e=null===(t=this.HideWindowUI())||void 0===t?void 0:t.asBoolean())&&void 0!==e&&e},e.prototype.getFitWindow=function(){var t,e;return null!==(e=null===(t=this.FitWindow())||void 0===t?void 0:t.asBoolean())&&void 0!==e&&e},e.prototype.getCenterWindow=function(){var t,e;return null!==(e=null===(t=this.CenterWindow())||void 0===t?void 0:t.asBoolean())&&void 0!==e&&e},e.prototype.getDisplayDocTitle=function(){var t,e;return null!==(e=null===(t=this.DisplayDocTitle())||void 0===t?void 0:t.asBoolean())&&void 0!==e&&e},e.prototype.getNonFullScreenPageMode=function(){var e,n,r=null===(e=this.NonFullScreenPageMode())||void 0===e?void 0:e.decodeText();return null!==(n=Pl(r,t.NonFullScreenPageMode))&&void 0!==n?n:t.NonFullScreenPageMode.UseNone},e.prototype.getReadingDirection=function(){var e,n,r=null===(e=this.Direction())||void 0===e?void 0:e.decodeText();return null!==(n=Pl(r,t.ReadingDirection))&&void 0!==n?n:t.ReadingDirection.L2R},e.prototype.getPrintScaling=function(){var e,n,r=null===(e=this.PrintScaling())||void 0===e?void 0:e.decodeText();return null!==(n=Pl(r,t.PrintScaling))&&void 0!==n?n:t.PrintScaling.AppDefault},e.prototype.getDuplex=function(){var e,n=null===(e=this.Duplex())||void 0===e?void 0:e.decodeText();return Pl(n,t.Duplex)},e.prototype.getPickTrayByPDFSize=function(){var t;return null===(t=this.PickTrayByPDFSize())||void 0===t?void 0:t.asBoolean()},e.prototype.getPrintPageRange=function(){var t=this.PrintPageRange();if(!t)return[];for(var e=[],n=0;n<t.size();n+=2){var r=t.lookup(n,co).asNumber(),i=t.lookup(n+1,co).asNumber();e.push({start:r,end:i})}return e},e.prototype.getNumCopies=function(){var t,e;return null!==(e=null===(t=this.NumCopies())||void 0===t?void 0:t.asNumber())&&void 0!==e?e:1},e.prototype.setHideToolbar=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("HideToolbar"),e)},e.prototype.setHideMenubar=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("HideMenubar"),e)},e.prototype.setHideWindowUI=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("HideWindowUI"),e)},e.prototype.setFitWindow=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("FitWindow"),e)},e.prototype.setCenterWindow=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("CenterWindow"),e)},e.prototype.setDisplayDocTitle=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("DisplayDocTitle"),e)},e.prototype.setNonFullScreenPageMode=function(e){Cn(e,"nonFullScreenPageMode",t.NonFullScreenPageMode);var n=Fo.of(e);this.dict.set(Fo.of("NonFullScreenPageMode"),n)},e.prototype.setReadingDirection=function(e){Cn(e,"readingDirection",t.ReadingDirection);var n=Fo.of(e);this.dict.set(Fo.of("Direction"),n)},e.prototype.setPrintScaling=function(e){Cn(e,"printScaling",t.PrintScaling);var n=Fo.of(e);this.dict.set(Fo.of("PrintScaling"),n)},e.prototype.setDuplex=function(e){Cn(e,"duplex",t.Duplex);var n=Fo.of(e);this.dict.set(Fo.of("Duplex"),n)},e.prototype.setPickTrayByPDFSize=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("PickTrayByPDFSize"),e)},e.prototype.setPrintPageRange=function(t){Array.isArray(t)||(t=[t]);for(var e=[],n=0,r=t.length;n<r;n++)e.push(t[n].start),e.push(t[n].end);Bn(e,"printPageRange",["number"]);var i=this.dict.context.obj(e);this.dict.set(Fo.of("PrintPageRange"),i)},e.prototype.setNumCopies=function(t){Nn(t,"numCopies",1,Number.MAX_VALUE),Mn(t,"numCopies");var e=this.dict.context.obj(t);this.dict.set(Fo.of("NumCopies"),e)},e.fromDict=function(t){return new e(t)},e.create=function(t){return new e(t.obj({}))},e}(),Nl=/\/([^\0\t\n\f\r\ ]+)[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]+Tf/,El=function(){function t(t,e){this.dict=t,this.ref=e}return t.prototype.T=function(){return this.dict.lookupMaybe(Fo.of("T"),na,Yo)},t.prototype.Ff=function(){var t=this.getInheritableAttribute(Fo.of("Ff"));return this.dict.context.lookupMaybe(t,co)},t.prototype.V=function(){var t=this.getInheritableAttribute(Fo.of("V"));return this.dict.context.lookup(t)},t.prototype.Kids=function(){return this.dict.lookupMaybe(Fo.of("Kids"),fo)},t.prototype.DA=function(){var t=this.dict.lookup(Fo.of("DA"));if(t instanceof na||t instanceof Yo)return t},t.prototype.setKids=function(t){this.dict.set(Fo.of("Kids"),this.dict.context.obj(t))},t.prototype.getParent=function(){var e=this.dict.get(Fo.of("Parent"));if(e instanceof Ro)return new t(this.dict.lookup(Fo.of("Parent"),Co),e)},t.prototype.setParent=function(t){t?this.dict.set(Fo.of("Parent"),t):this.dict.delete(Fo.of("Parent"))},t.prototype.getFullyQualifiedName=function(){var t=this.getParent();return t?t.getFullyQualifiedName()+"."+this.getPartialName():this.getPartialName()},t.prototype.getPartialName=function(){var t;return null===(t=this.T())||void 0===t?void 0:t.decodeText()},t.prototype.setPartialName=function(t){t?this.dict.set(Fo.of("T"),Yo.fromText(t)):this.dict.delete(Fo.of("T"))},t.prototype.setDefaultAppearance=function(t){this.dict.set(Fo.of("DA"),na.of(t))},t.prototype.getDefaultAppearance=function(){var t=this.DA();return t instanceof Yo?t.decodeText():null==t?void 0:t.asString()},t.prototype.setFontSize=function(t){var e,n=null!==(e=this.getFullyQualifiedName())&&void 0!==e?e:"",r=this.getDefaultAppearance();if(!r)throw new ar(n);var i=N(r,Nl);if(!i.match)throw new sr(n);var o=r.slice(0,i.pos-i.match[0].length),a=i.pos<=r.length?r.slice(i.pos):"",s=o+" /"+i.match[1]+" "+t+" Tf "+a;this.setDefaultAppearance(s)},t.prototype.getFlags=function(){var t,e;return null!==(e=null===(t=this.Ff())||void 0===t?void 0:t.asNumber())&&void 0!==e?e:0},t.prototype.setFlags=function(t){this.dict.set(Fo.of("Ff"),co.of(t))},t.prototype.hasFlag=function(t){return 0!=(this.getFlags()&t)},t.prototype.setFlag=function(t){var e=this.getFlags();this.setFlags(e|t)},t.prototype.clearFlag=function(t){var e=this.getFlags();this.setFlags(e&~t)},t.prototype.setFlagTo=function(t,e){e?this.setFlag(t):this.clearFlag(t)},t.prototype.getInheritableAttribute=function(t){var e;return this.ascend((function(n){e||(e=n.dict.get(t))})),e},t.prototype.ascend=function(t){t(this);var e=this.getParent();e&&e.ascend(t)},t}(),jl=function(){function t(t){this.dict=t}return t.prototype.W=function(){var t=this.dict.lookup(Fo.of("W"));if(t instanceof co)return t},t.prototype.getWidth=function(){var t,e;return null!==(e=null===(t=this.W())||void 0===t?void 0:t.asNumber())&&void 0!==e?e:1},t.prototype.setWidth=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("W"),e)},t.fromDict=function(e){return new t(e)},t}(),Ml=function(){function t(t){this.dict=t}return t.prototype.Rect=function(){return this.dict.lookup(Fo.of("Rect"),fo)},t.prototype.AP=function(){return this.dict.lookupMaybe(Fo.of("AP"),Co)},t.prototype.F=function(){var t=this.dict.lookup(Fo.of("F"));return this.dict.context.lookupMaybe(t,co)},t.prototype.getRectangle=function(){var t,e=this.Rect();return null!==(t=null==e?void 0:e.asRectangle())&&void 0!==t?t:{x:0,y:0,width:0,height:0}},t.prototype.setRectangle=function(t){var e=t.x,n=t.y,r=t.width,i=t.height,o=this.dict.context.obj([e,n,e+r,n+i]);this.dict.set(Fo.of("Rect"),o)},t.prototype.getAppearanceState=function(){var t=this.dict.lookup(Fo.of("AS"));if(t instanceof Fo)return t},t.prototype.setAppearanceState=function(t){this.dict.set(Fo.of("AS"),t)},t.prototype.setAppearances=function(t){this.dict.set(Fo.of("AP"),t)},t.prototype.ensureAP=function(){var t=this.AP();return t||(t=this.dict.context.obj({}),this.dict.set(Fo.of("AP"),t)),t},t.prototype.getNormalAppearance=function(){var t=this.ensureAP().get(Fo.of("N"));if(t instanceof Ro||t instanceof Co)return t;throw new Error("Unexpected N type: "+(null==t?void 0:t.constructor.name))},t.prototype.setNormalAppearance=function(t){this.ensureAP().set(Fo.of("N"),t)},t.prototype.setRolloverAppearance=function(t){this.ensureAP().set(Fo.of("R"),t)},t.prototype.setDownAppearance=function(t){this.ensureAP().set(Fo.of("D"),t)},t.prototype.removeRolloverAppearance=function(){var t=this.AP();null==t||t.delete(Fo.of("R"))},t.prototype.removeDownAppearance=function(){var t=this.AP();null==t||t.delete(Fo.of("D"))},t.prototype.getAppearances=function(){var t=this.AP();if(t)return{normal:t.lookup(Fo.of("N"),Co,Ao),rollover:t.lookupMaybe(Fo.of("R"),Co,Ao),down:t.lookupMaybe(Fo.of("D"),Co,Ao)}},t.prototype.getFlags=function(){var t,e;return null!==(e=null===(t=this.F())||void 0===t?void 0:t.asNumber())&&void 0!==e?e:0},t.prototype.setFlags=function(t){this.dict.set(Fo.of("F"),co.of(t))},t.prototype.hasFlag=function(t){return 0!=(this.getFlags()&t)},t.prototype.setFlag=function(t){var e=this.getFlags();this.setFlags(e|t)},t.prototype.clearFlag=function(t){var e=this.getFlags();this.setFlags(e&~t)},t.prototype.setFlagTo=function(t,e){e?this.setFlag(t):this.clearFlag(t)},t.fromDict=function(e){return new t(e)},t}(),Il=function(){function t(t){this.dict=t}return t.prototype.R=function(){var t=this.dict.lookup(Fo.of("R"));if(t instanceof co)return t},t.prototype.BC=function(){var t=this.dict.lookup(Fo.of("BC"));if(t instanceof fo)return t},t.prototype.BG=function(){var t=this.dict.lookup(Fo.of("BG"));if(t instanceof fo)return t},t.prototype.CA=function(){var t=this.dict.lookup(Fo.of("CA"));if(t instanceof Yo||t instanceof na)return t},t.prototype.RC=function(){var t=this.dict.lookup(Fo.of("RC"));if(t instanceof Yo||t instanceof na)return t},t.prototype.AC=function(){var t=this.dict.lookup(Fo.of("AC"));if(t instanceof Yo||t instanceof na)return t},t.prototype.getRotation=function(){var t;return null===(t=this.R())||void 0===t?void 0:t.asNumber()},t.prototype.getBorderColor=function(){var t=this.BC();if(t){for(var e=[],n=0,r=null==t?void 0:t.size();n<r;n++){var i=t.get(n);i instanceof co&&e.push(i.asNumber())}return e}},t.prototype.getBackgroundColor=function(){var t=this.BG();if(t){for(var e=[],n=0,r=null==t?void 0:t.size();n<r;n++){var i=t.get(n);i instanceof co&&e.push(i.asNumber())}return e}},t.prototype.getCaptions=function(){var t=this.CA(),e=this.RC(),n=this.AC();return{normal:null==t?void 0:t.decodeText(),rollover:null==e?void 0:e.decodeText(),down:null==n?void 0:n.decodeText()}},t.prototype.setRotation=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("R"),e)},t.prototype.setBorderColor=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("BC"),e)},t.prototype.setBackgroundColor=function(t){var e=this.dict.context.obj(t);this.dict.set(Fo.of("BG"),e)},t.prototype.setCaptions=function(t){var e=Yo.fromText(t.normal);if(this.dict.set(Fo.of("CA"),e),t.rollover){var n=Yo.fromText(t.rollover);this.dict.set(Fo.of("RC"),n)}else this.dict.delete(Fo.of("RC"));if(t.down){var r=Yo.fromText(t.down);this.dict.set(Fo.of("AC"),r)}else this.dict.delete(Fo.of("AC"))},t.fromDict=function(e){return new t(e)},t}(),Ul=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.MK=function(){var t=this.dict.lookup(Fo.of("MK"));if(t instanceof Co)return t},e.prototype.BS=function(){var t=this.dict.lookup(Fo.of("BS"));if(t instanceof Co)return t},e.prototype.DA=function(){var t=this.dict.lookup(Fo.of("DA"));if(t instanceof na||t instanceof Yo)return t},e.prototype.P=function(){var t=this.dict.get(Fo.of("P"));if(t instanceof Ro)return t},e.prototype.setP=function(t){this.dict.set(Fo.of("P"),t)},e.prototype.setDefaultAppearance=function(t){this.dict.set(Fo.of("DA"),na.of(t))},e.prototype.getDefaultAppearance=function(){var t=this.DA();return t instanceof Yo?t.decodeText():null==t?void 0:t.asString()},e.prototype.getAppearanceCharacteristics=function(){var t=this.MK();if(t)return Il.fromDict(t)},e.prototype.getOrCreateAppearanceCharacteristics=function(){var t=this.MK();if(t)return Il.fromDict(t);var e=Il.fromDict(this.dict.context.obj({}));return this.dict.set(Fo.of("MK"),e.dict),e},e.prototype.getBorderStyle=function(){var t=this.BS();if(t)return jl.fromDict(t)},e.prototype.getOrCreateBorderStyle=function(){var t=this.BS();if(t)return jl.fromDict(t);var e=jl.fromDict(this.dict.context.obj({}));return this.dict.set(Fo.of("BS"),e.dict),e},e.prototype.getOnValue=function(){var t,e=null===(t=this.getAppearances())||void 0===t?void 0:t.normal;if(e instanceof Co)for(var n=e.keys(),r=0,i=n.length;r<i;r++){var o=n[r];if(o!==Fo.of("Off"))return o}},e.fromDict=function(t){return new e(t)},e.create=function(t,n){return new e(t.obj({Type:"Annot",Subtype:"Widget",Rect:[0,0,0,0],Parent:n}))},e}(Ml),Vl=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.FT=function(){var t=this.getInheritableAttribute(Fo.of("FT"));return this.dict.context.lookup(t,Fo)},e.prototype.getWidgets=function(){var t=this.Kids();if(!t)return[Ul.fromDict(this.dict)];for(var e=new Array(t.size()),n=0,r=t.size();n<r;n++){var i=t.lookup(n,Co);e[n]=Ul.fromDict(i)}return e},e.prototype.addWidget=function(t){this.normalizedEntries().Kids.push(t)},e.prototype.removeWidget=function(t){var e=this.Kids();if(e){if(t<0||t>e.size())throw new rr(t,0,e.size());e.remove(t)}else{if(0!==t)throw new rr(t,0,0);this.setKids([])}},e.prototype.normalizedEntries=function(){var t=this.Kids();return t||(t=this.dict.context.obj([this.ref]),this.dict.set(Fo.of("Kids"),t)),{Kids:t}},e.fromDict=function(t,n){return new e(t,n)},e}(El),Wl=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.Opt=function(){return this.dict.lookupMaybe(Fo.of("Opt"),na,Yo,fo)},e.prototype.setOpt=function(t){this.dict.set(Fo.of("Opt"),this.dict.context.obj(t))},e.prototype.getExportValues=function(){var t=this.Opt();if(t){if(t instanceof na||t instanceof Yo)return[t];for(var e=[],n=0,r=t.size();n<r;n++){var i=t.lookup(n);(i instanceof na||i instanceof Yo)&&e.push(i)}return e}},e.prototype.removeExportValue=function(t){var e=this.Opt();if(e)if(e instanceof na||e instanceof Yo){if(0!==t)throw new rr(t,0,0);this.setOpt([])}else{if(t<0||t>e.size())throw new rr(t,0,e.size());e.remove(t)}},e.prototype.normalizeExportValues=function(){for(var t,e,n,r,i=null!==(t=this.getExportValues())&&void 0!==t?t:[],o=[],a=this.getWidgets(),s=0,l=a.length;s<l;s++){var h=a[s],u=null!==(e=i[s])&&void 0!==e?e:Yo.fromText(null!==(r=null===(n=h.getOnValue())||void 0===n?void 0:n.decodeText())&&void 0!==r?r:"");o.push(u)}this.setOpt(o)},e.prototype.addOpt=function(t,e){var n;this.normalizeExportValues();var r,i=t.decodeText();if(e)for(var o=null!==(n=this.getExportValues())&&void 0!==n?n:[],a=0,s=o.length;a<s;a++){o[a].decodeText()===i&&(r=a)}var l=this.Opt();return l.push(t),null!=r?r:l.size()-1},e.prototype.addWidgetWithOpt=function(t,e,n){var r=this.addOpt(e,n),i=Fo.of(String(r));return this.addWidget(t),i},e}(Vl),ql=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.setValue=function(t){var e;if(t!==(null!==(e=this.getOnValue())&&void 0!==e?e:Fo.of("Yes"))&&t!==Fo.of("Off"))throw new ir;this.dict.set(Fo.of("V"),t);for(var n=this.getWidgets(),r=0,i=n.length;r<i;r++){var o=n[r],a=o.getOnValue()===t?t:Fo.of("Off");o.setAppearanceState(a)}},e.prototype.getValue=function(){var t=this.V();return t instanceof Fo?t:Fo.of("Off")},e.prototype.getOnValue=function(){var t=this.getWidgets()[0];return null==t?void 0:t.getOnValue()},e.fromDict=function(t,n){return new e(t,n)},e.create=function(t){var n=t.obj({FT:"Btn",Kids:[]});return new e(n,t.register(n))},e}(Wl),Ll=function(t){return 1<<t};(zl=t.AcroFieldFlags||(t.AcroFieldFlags={}))[zl.ReadOnly=Ll(0)]="ReadOnly",zl[zl.Required=Ll(1)]="Required",zl[zl.NoExport=Ll(2)]="NoExport",(Rl=t.AcroButtonFlags||(t.AcroButtonFlags={}))[Rl.NoToggleToOff=Ll(14)]="NoToggleToOff",Rl[Rl.Radio=Ll(15)]="Radio",Rl[Rl.PushButton=Ll(16)]="PushButton",Rl[Rl.RadiosInUnison=Ll(25)]="RadiosInUnison",(Ol=t.AcroTextFlags||(t.AcroTextFlags={}))[Ol.Multiline=Ll(12)]="Multiline",Ol[Ol.Password=Ll(13)]="Password",Ol[Ol.FileSelect=Ll(20)]="FileSelect",Ol[Ol.DoNotSpellCheck=Ll(22)]="DoNotSpellCheck",Ol[Ol.DoNotScroll=Ll(23)]="DoNotScroll",Ol[Ol.Comb=Ll(24)]="Comb",Ol[Ol.RichText=Ll(25)]="RichText",(Dl=t.AcroChoiceFlags||(t.AcroChoiceFlags={}))[Dl.Combo=Ll(17)]="Combo",Dl[Dl.Edit=Ll(18)]="Edit",Dl[Dl.Sort=Ll(19)]="Sort",Dl[Dl.MultiSelect=Ll(21)]="MultiSelect",Dl[Dl.DoNotSpellCheck=Ll(22)]="DoNotSpellCheck",Dl[Dl.CommitOnSelChange=Ll(26)]="CommitOnSelChange";var Kl=function(e){function r(){return null!==e&&e.apply(this,arguments)||this}return n(r,e),r.prototype.setValues=function(e){if(this.hasFlag(t.AcroChoiceFlags.Combo)&&!this.hasFlag(t.AcroChoiceFlags.Edit)&&!this.valuesAreValid(e))throw new ir;if(0===e.length&&this.dict.delete(Fo.of("V")),1===e.length&&this.dict.set(Fo.of("V"),e[0]),e.length>1){if(!this.hasFlag(t.AcroChoiceFlags.MultiSelect))throw new or;this.dict.set(Fo.of("V"),this.dict.context.obj(e))}this.updateSelectedIndices(e)},r.prototype.valuesAreValid=function(t){for(var e=this.getOptions(),n=function(n,r){var i=t[n].decodeText();if(!e.find((function(t){return i===(t.display||t.value).decodeText()})))return{value:!1}},r=0,i=t.length;r<i;r++){var o=n(r);if("object"==typeof o)return o.value}return!0},r.prototype.updateSelectedIndices=function(t){if(t.length>1){for(var e=new Array(t.length),n=this.getOptions(),r=function(r,i){var o=t[r].decodeText();e[r]=n.findIndex((function(t){return o===(t.display||t.value).decodeText()}))},i=0,o=t.length;i<o;i++)r(i);this.dict.set(Fo.of("I"),this.dict.context.obj(e.sort()))}else this.dict.delete(Fo.of("I"))},r.prototype.getValues=function(){var t=this.V();if(t instanceof na||t instanceof Yo)return[t];if(t instanceof fo){for(var e=[],n=0,r=t.size();n<r;n++){var i=t.lookup(n);(i instanceof na||i instanceof Yo)&&e.push(i)}return e}return[]},r.prototype.Opt=function(){return this.dict.lookupMaybe(Fo.of("Opt"),na,Yo,fo)},r.prototype.setOptions=function(t){for(var e=new Array(t.length),n=0,r=t.length;n<r;n++){var i=t[n],o=i.value,a=i.display;e[n]=this.dict.context.obj([o,a||o])}this.dict.set(Fo.of("Opt"),this.dict.context.obj(e))},r.prototype.getOptions=function(){var t=this.Opt();if(t instanceof na||t instanceof Yo)return[{value:t,display:t}];if(t instanceof fo){for(var e=[],n=0,r=t.size();n<r;n++){var i=t.lookup(n);if((i instanceof na||i instanceof Yo)&&e.push({value:i,display:i}),i instanceof fo&&i.size()>0){var o=i.lookup(0,na,Yo),a=i.lookupMaybe(1,na,Yo);e.push({value:o,display:a||o})}}return e}return[]},r}(Vl),Gl=function(e){function r(){return null!==e&&e.apply(this,arguments)||this}return n(r,e),r.fromDict=function(t,e){return new r(t,e)},r.create=function(e){var n=e.obj({FT:"Ch",Ff:t.AcroChoiceFlags.Combo,Kids:[]});return new r(n,e.register(n))},r}(Kl),Hl=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.addField=function(t){var e=this.normalizedEntries().Kids;null==e||e.push(t)},e.prototype.normalizedEntries=function(){var t=this.Kids();return t||(t=this.dict.context.obj([]),this.dict.set(Fo.of("Kids"),t)),{Kids:t}},e.fromDict=function(t,n){return new e(t,n)},e.create=function(t){var n=t.obj({});return new e(n,t.register(n))},e}(El),_l=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.fromDict=function(t,n){return new e(t,n)},e}(Vl),Xl=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.MaxLen=function(){var t=this.dict.lookup(Fo.of("MaxLen"));if(t instanceof co)return t},e.prototype.Q=function(){var t=this.dict.lookup(Fo.of("Q"));if(t instanceof co)return t},e.prototype.setMaxLength=function(t){this.dict.set(Fo.of("MaxLen"),co.of(t))},e.prototype.removeMaxLength=function(){this.dict.delete(Fo.of("MaxLen"))},e.prototype.getMaxLength=function(){var t;return null===(t=this.MaxLen())||void 0===t?void 0:t.asNumber()},e.prototype.setQuadding=function(t){this.dict.set(Fo.of("Q"),co.of(t))},e.prototype.getQuadding=function(){var t;return null===(t=this.Q())||void 0===t?void 0:t.asNumber()},e.prototype.setValue=function(t){this.dict.set(Fo.of("V"),t)},e.prototype.removeValue=function(){this.dict.delete(Fo.of("V"))},e.prototype.getValue=function(){var t=this.V();if(t instanceof na||t instanceof Yo)return t},e.fromDict=function(t,n){return new e(t,n)},e.create=function(t){var n=t.obj({FT:"Tx",Kids:[]});return new e(n,t.register(n))},e}(Vl),Zl=function(e){function r(){return null!==e&&e.apply(this,arguments)||this}return n(r,e),r.fromDict=function(t,e){return new r(t,e)},r.create=function(e){var n=e.obj({FT:"Btn",Ff:t.AcroButtonFlags.PushButton,Kids:[]});return new r(n,e.register(n))},r}(Wl),Yl=function(e){function r(){return null!==e&&e.apply(this,arguments)||this}return n(r,e),r.prototype.setValue=function(t){if(!this.getOnValues().includes(t)&&t!==Fo.of("Off"))throw new ir;this.dict.set(Fo.of("V"),t);for(var e=this.getWidgets(),n=0,r=e.length;n<r;n++){var i=e[n],o=i.getOnValue()===t?t:Fo.of("Off");i.setAppearanceState(o)}},r.prototype.getValue=function(){var t=this.V();return t instanceof Fo?t:Fo.of("Off")},r.prototype.getOnValues=function(){for(var t=this.getWidgets(),e=[],n=0,r=t.length;n<r;n++){var i=t[n].getOnValue();i&&e.push(i)}return e},r.fromDict=function(t,e){return new r(t,e)},r.create=function(e){var n=e.obj({FT:"Btn",Ff:t.AcroButtonFlags.Radio,Kids:[]});return new r(n,e.register(n))},r}(Wl),Jl=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.fromDict=function(t,n){return new e(t,n)},e.create=function(t){var n=t.obj({FT:"Ch",Kids:[]});return new e(n,t.register(n))},e}(Kl),Ql=function(t){if(!t)return[];for(var e=[],n=0,r=t.size();n<r;n++){var i=t.get(n),o=t.lookup(n);i instanceof Ro&&o instanceof Co&&e.push([$l(o,i),i])}return e},$l=function(t,e){return th(t)?Hl.fromDict(t,e):eh(t,e)},th=function(t){var e=t.lookup(Fo.of("Kids"));if(e instanceof fo)for(var n=0,r=e.size();n<r;n++){var i=e.lookup(n);if(i instanceof Co&&i.has(Fo.of("T")))return!0}return!1},eh=function(t,e){var n=oh(t,Fo.of("FT")),r=t.context.lookup(n,Fo);return r===Fo.of("Btn")?nh(t,e):r===Fo.of("Ch")?rh(t,e):r===Fo.of("Tx")?Xl.fromDict(t,e):r===Fo.of("Sig")?_l.fromDict(t,e):Vl.fromDict(t,e)},nh=function(e,n){var r,i=oh(e,Fo.of("Ff")),o=e.context.lookupMaybe(i,co),a=null!==(r=null==o?void 0:o.asNumber())&&void 0!==r?r:0;return ih(a,t.AcroButtonFlags.PushButton)?Zl.fromDict(e,n):ih(a,t.AcroButtonFlags.Radio)?Yl.fromDict(e,n):ql.fromDict(e,n)},rh=function(e,n){var r,i=oh(e,Fo.of("Ff")),o=e.context.lookupMaybe(i,co),a=null!==(r=null==o?void 0:o.asNumber())&&void 0!==r?r:0;return ih(a,t.AcroChoiceFlags.Combo)?Gl.fromDict(e,n):Jl.fromDict(e,n)},ih=function(t,e){return 0!=(t&e)},oh=function(t,e){var n;return ah(t,(function(t){n||(n=t.get(e))})),n},ah=function(t,e){e(t);var n=t.lookupMaybe(Fo.of("Parent"),Co);n&&ah(n,e)},sh=function(){function t(t){this.dict=t}return t.prototype.Fields=function(){var t=this.dict.lookup(Fo.of("Fields"));if(t instanceof fo)return t},t.prototype.getFields=function(){for(var t=this.normalizedEntries().Fields,e=new Array(t.size()),n=0,r=t.size();n<r;n++){var i=t.get(n),o=t.lookup(n,Co);e[n]=[$l(o,i),i]}return e},t.prototype.getAllFields=function(){var t=[],e=function(n){if(n)for(var r=0,i=n.length;r<i;r++){var o=n[r];t.push(o);var a=o[0];a instanceof Hl&&e(Ql(a.Kids()))}};return e(this.getFields()),t},t.prototype.addField=function(t){var e=this.normalizedEntries().Fields;null==e||e.push(t)},t.prototype.removeField=function(t){var e=t.getParent(),n=void 0===e?this.normalizedEntries().Fields:e.Kids(),r=null==n?void 0:n.indexOf(t.ref);if(void 0===n||void 0===r)throw new Error("Tried to remove inexistent field "+t.getFullyQualifiedName());n.remove(r),void 0!==e&&0===n.size()&&this.removeField(e)},t.prototype.normalizedEntries=function(){var t=this.Fields();return t||(t=this.dict.context.obj([]),this.dict.set(Fo.of("Fields"),t)),{Fields:t}},t.fromDict=function(e){return new t(e)},t.create=function(e){return new t(e.obj({Fields:[]}))},t}(),lh=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.Pages=function(){return this.lookup(Fo.of("Pages"),Co)},e.prototype.AcroForm=function(){return this.lookupMaybe(Fo.of("AcroForm"),Co)},e.prototype.getAcroForm=function(){var t=this.AcroForm();if(t)return sh.fromDict(t)},e.prototype.getOrCreateAcroForm=function(){var t=this.getAcroForm();if(!t){t=sh.create(this.context);var e=this.context.register(t.dict);this.set(Fo.of("AcroForm"),e)}return t},e.prototype.ViewerPreferences=function(){return this.lookupMaybe(Fo.of("ViewerPreferences"),Co)},e.prototype.getViewerPreferences=function(){var t=this.ViewerPreferences();if(t)return Bl.fromDict(t)},e.prototype.getOrCreateViewerPreferences=function(){var t=this.getViewerPreferences();if(!t){t=Bl.create(this.context);var e=this.context.register(t.dict);this.set(Fo.of("ViewerPreferences"),e)}return t},e.prototype.insertLeafNode=function(t,e){var n=this.get(Fo.of("Pages"));return this.Pages().insertLeafNode(t,e)||n},e.prototype.removeLeafNode=function(t){this.Pages().removeLeafNode(t)},e.withContextAndPages=function(t,n){var r=new Map;return r.set(Fo.of("Type"),Fo.of("Catalog")),r.set(Fo.of("Pages"),n),new e(r,t)},e.fromMapWithContext=function(t,n){return new e(t,n)},e}(Co),hh=function(t){function e(){return null!==t&&t.apply(this,arguments)||this}return n(e,t),e.prototype.Parent=function(){return this.lookup(Fo.of("Parent"))},e.prototype.Kids=function(){return this.lookup(Fo.of("Kids"),fo)},e.prototype.Count=function(){return this.lookup(Fo.of("Count"),co)},e.prototype.pushTreeNode=function(t){this.Kids().push(t)},e.prototype.pushLeafNode=function(t){var e=this.Kids();this.insertLeafKid(e.size(),t)},e.prototype.insertLeafNode=function(t,n){var r=this.Kids(),i=this.Count().asNumber();if(n>i)throw new er(n,i);for(var o=n,a=0,s=r.size();a<s;a++){if(0===o)return void this.insertLeafKid(a,t);var l=r.get(a),h=this.context.lookup(l);if(h instanceof e){if(h.Count().asNumber()>o)return h.insertLeafNode(t,o)||l;o-=h.Count().asNumber()}h instanceof Uo&&(o-=1)}if(0!==o)throw new nr(n,"insertLeafNode");this.insertLeafKid(r.size(),t)},e.prototype.removeLeafNode=function(t,n){void 0===n&&(n=!0);var r=this.Kids(),i=this.Count().asNumber();if(t>=i)throw new er(t,i);for(var o=t,a=0,s=r.size();a<s;a++){var l=r.get(a),h=this.context.lookup(l);if(h instanceof e){if(h.Count().asNumber()>o)return h.removeLeafNode(o,n),void(n&&0===h.Kids().size()&&r.remove(a));o-=h.Count().asNumber()}if(h instanceof Uo){if(0===o)return void this.removeKid(a);o-=1}}throw new nr(t,"removeLeafNode")},e.prototype.ascend=function(t){t(this);var e=this.Parent();e&&e.ascend(t)},e.prototype.traverse=function(t){for(var n=this.Kids(),r=0,i=n.size();r<i;r++){var o=n.get(r),a=this.context.lookup(o);a instanceof e&&a.traverse(t),t(a,o)}},e.prototype.insertLeafKid=function(t,e){var n=this.Kids();this.ascend((function(t){var e=t.Count().asNumber()+1;t.set(Fo.of("Count"),co.of(e))})),n.insert(t,e)},e.prototype.removeKid=function(t){var e=this.Kids();e.lookup(t)instanceof Uo&&this.ascend((function(t){var e=t.Count().asNumber()-1;t.set(Fo.of("Count"),co.of(e))})),e.remove(t)},e.withContext=function(t,n){var r=new Map;return r.set(Fo.of("Type"),Fo.of("Pages")),r.set(Fo.of("Kids"),t.obj([])),r.set(Fo.of("Count"),t.obj(0)),n&&r.set(Fo.of("Parent"),n),new e(r,t)},e.fromMapWithContext=function(t,n){return new e(t,n)},e}(Co),uh=new Uint8Array(256);uh[mr.Zero]=1,uh[mr.One]=1,uh[mr.Two]=1,uh[mr.Three]=1,uh[mr.Four]=1,uh[mr.Five]=1,uh[mr.Six]=1,uh[mr.Seven]=1,uh[mr.Eight]=1,uh[mr.Nine]=1;var ch=new Uint8Array(256);ch[mr.Period]=1,ch[mr.Plus]=1,ch[mr.Minus]=1;for(var dh=new Uint8Array(256),fh=0;fh<256;fh++)dh[fh]=uh[fh]||ch[fh]?1:0;var ph,gh=mr.Newline,vh=mr.CarriageReturn,yh=function(){function t(t,e){void 0===e&&(e=!1),this.bytes=t,this.capNumbers=e}return t.prototype.parseRawInt=function(){for(var t="";!this.bytes.done();){var e=this.bytes.peek();if(!uh[e])break;t+=b(this.bytes.next())}var n=Number(t);if(!t||!isFinite(n))throw new lr(this.bytes.position(),t);return n},t.prototype.parseRawNumber=function(){for(var t="";!this.bytes.done();){var e=this.bytes.peek();if(!dh[e])break;if(t+=b(this.bytes.next()),e===mr.Period)break}for(;!this.bytes.done();){e=this.bytes.peek();if(!uh[e])break;t+=b(this.bytes.next())}var n=Number(t);if(!t||!isFinite(n))throw new lr(this.bytes.position(),t);if(n>Number.MAX_SAFE_INTEGER){if(this.capNumbers){var r="Parsed number that is too large for some PDF readers: "+t+", using Number.MAX_SAFE_INTEGER instead.";return console.warn(r),Number.MAX_SAFE_INTEGER}r="Parsed number that is too large for some PDF readers: "+t+", not capping.";console.warn(r)}return n},t.prototype.skipWhitespace=function(){for(;!this.bytes.done()&&yo[this.bytes.peek()];)this.bytes.next()},t.prototype.skipLine=function(){for(;!this.bytes.done();){var t=this.bytes.peek();if(t===gh||t===vh)return;this.bytes.next()}},t.prototype.skipComment=function(){if(this.bytes.peek()!==mr.Percent)return!1;for(;!this.bytes.done();){var t=this.bytes.peek();if(t===gh||t===vh)return!0;this.bytes.next()}return!0},t.prototype.skipWhitespaceAndComments=function(){for(this.skipWhitespace();this.skipComment();)this.skipWhitespace()},t.prototype.matchKeyword=function(t){for(var e=this.bytes.offset(),n=0,r=t.length;n<r;n++)if(this.bytes.done()||this.bytes.next()!==t[n])return this.bytes.moveTo(e),!1;return!0},t}(),mh=function(){function t(t){this.idx=0,this.line=0,this.column=0,this.bytes=t,this.length=this.bytes.length}return t.prototype.moveTo=function(t){this.idx=t},t.prototype.next=function(){var t=this.bytes[this.idx++];return t===mr.Newline?(this.line+=1,this.column=0):this.column+=1,t},t.prototype.assertNext=function(t){if(this.peek()!==t)throw new ur(this.position(),t,this.peek());return this.next()},t.prototype.peek=function(){return this.bytes[this.idx]},t.prototype.peekAhead=function(t){return this.bytes[this.idx+t]},t.prototype.peekAt=function(t){return this.bytes[t]},t.prototype.done=function(){return this.idx>=this.length},t.prototype.offset=function(){return this.idx},t.prototype.slice=function(t,e){return this.bytes.slice(t,e)},t.prototype.position=function(){return{line:this.line,column:this.column,offset:this.idx}},t.of=function(e){return new t(e)},t.fromPDFRawStream=function(e){return t.of(Al(e).decode())},t}(),bh=mr.Space,wh=mr.CarriageReturn,xh=mr.Newline,kh=[mr.s,mr.t,mr.r,mr.e,mr.a,mr.m],Fh=[mr.e,mr.n,mr.d,mr.s,mr.t,mr.r,mr.e,mr.a,mr.m],Sh={header:[mr.Percent,mr.P,mr.D,mr.F,mr.Dash],eof:[mr.Percent,mr.Percent,mr.E,mr.O,mr.F],obj:[mr.o,mr.b,mr.j],endobj:[mr.e,mr.n,mr.d,mr.o,mr.b,mr.j],xref:[mr.x,mr.r,mr.e,mr.f],trailer:[mr.t,mr.r,mr.a,mr.i,mr.l,mr.e,mr.r],startxref:[mr.s,mr.t,mr.a,mr.r,mr.t,mr.x,mr.r,mr.e,mr.f],true:[mr.t,mr.r,mr.u,mr.e],false:[mr.f,mr.a,mr.l,mr.s,mr.e],null:[mr.n,mr.u,mr.l,mr.l],stream:kh,streamEOF1:a(kh,[bh,wh,xh]),streamEOF2:a(kh,[wh,xh]),streamEOF3:a(kh,[wh]),streamEOF4:a(kh,[xh]),endstream:Fh,EOF1endstream:a([wh,xh],Fh),EOF2endstream:a([wh],Fh),EOF3endstream:a([xh],Fh)},Ch=function(t){function e(e,n,r){void 0===r&&(r=!1);var i=t.call(this,e,r)||this;return i.context=n,i}return n(e,t),e.prototype.parseObject=function(){if(this.skipWhitespaceAndComments(),this.matchKeyword(Sh.true))return go.True;if(this.matchKeyword(Sh.false))return go.False;if(this.matchKeyword(Sh.null))return So;var t=this.bytes.peek();if(t===mr.LessThan&&this.bytes.peekAhead(1)===mr.LessThan)return this.parseDictOrStream();if(t===mr.LessThan)return this.parseHexString();if(t===mr.LeftParen)return this.parseString();if(t===mr.ForwardSlash)return this.parseName();if(t===mr.LeftSquareBracket)return this.parseArray();if(dh[t])return this.parseNumberOrRef();throw new cr(this.bytes.position(),t)},e.prototype.parseNumberOrRef=function(){var t=this.parseRawNumber();this.skipWhitespaceAndComments();var e=this.bytes.offset();if(uh[this.bytes.peek()]){var n=this.parseRawNumber();if(this.skipWhitespaceAndComments(),this.bytes.peek()===mr.R)return this.bytes.assertNext(mr.R),Ro.of(t,n)}return this.bytes.moveTo(e),co.of(t)},e.prototype.parseHexString=function(){var t="";for(this.bytes.assertNext(mr.LessThan);!this.bytes.done()&&this.bytes.peek()!==mr.GreaterThan;)t+=b(this.bytes.next());return this.bytes.assertNext(mr.GreaterThan),Yo.of(t)},e.prototype.parseString=function(){for(var t=0,e=!1,n="";!this.bytes.done();){var r=this.bytes.next();if(n+=b(r),e||(r===mr.LeftParen&&(t+=1),r===mr.RightParen&&(t-=1)),r===mr.BackSlash?e=!e:e&&(e=!1),0===t)return na.of(n.substring(1,n.length-1))}throw new pr(this.bytes.position())},e.prototype.parseName=function(){this.bytes.assertNext(mr.ForwardSlash);for(var t="";!this.bytes.done();){var e=this.bytes.peek();if(yo[e]||vo[e])break;t+=b(e),this.bytes.next()}return Fo.of(t)},e.prototype.parseArray=function(){this.bytes.assertNext(mr.LeftSquareBracket),this.skipWhitespaceAndComments();for(var t=fo.withContext(this.context);this.bytes.peek()!==mr.RightSquareBracket;){var e=this.parseObject();t.push(e),this.skipWhitespaceAndComments()}return this.bytes.assertNext(mr.RightSquareBracket),t},e.prototype.parseDict=function(){this.bytes.assertNext(mr.LessThan),this.bytes.assertNext(mr.LessThan),this.skipWhitespaceAndComments();for(var t=new Map;!this.bytes.done()&&this.bytes.peek()!==mr.GreaterThan&&this.bytes.peekAhead(1)!==mr.GreaterThan;){var e=this.parseName(),n=this.parseObject();t.set(e,n),this.skipWhitespaceAndComments()}this.skipWhitespaceAndComments(),this.bytes.assertNext(mr.GreaterThan),this.bytes.assertNext(mr.GreaterThan);var r=t.get(Fo.of("Type"));return r===Fo.of("Catalog")?lh.fromMapWithContext(t,this.context):r===Fo.of("Pages")?hh.fromMapWithContext(t,this.context):r===Fo.of("Page")?Uo.fromMapWithContext(t,this.context):Co.fromMapWithContext(t,this.context)},e.prototype.parseDictOrStream=function(){var t=this.bytes.position(),e=this.parseDict();if(this.skipWhitespaceAndComments(),!(this.matchKeyword(Sh.streamEOF1)||this.matchKeyword(Sh.streamEOF2)||this.matchKeyword(Sh.streamEOF3)||this.matchKeyword(Sh.streamEOF4)||this.matchKeyword(Sh.stream)))return e;var n,r=this.bytes.offset(),i=e.get(Fo.of("Length"));i instanceof co?(n=r+i.asNumber(),this.bytes.moveTo(n),this.skipWhitespaceAndComments(),this.matchKeyword(Sh.endstream)||(this.bytes.moveTo(r),n=this.findEndOfStreamFallback(t))):n=this.findEndOfStreamFallback(t);var o=this.bytes.slice(r,n);return To.of(e,o)},e.prototype.findEndOfStreamFallback=function(t){for(var e=1,n=this.bytes.offset();!this.bytes.done()&&(n=this.bytes.offset(),this.matchKeyword(Sh.stream)?e+=1:this.matchKeyword(Sh.EOF1endstream)||this.matchKeyword(Sh.EOF2endstream)||this.matchKeyword(Sh.EOF3endstream)||this.matchKeyword(Sh.endstream)?e-=1:this.bytes.next(),0!==e););if(0!==e)throw new fr(t);return n},e.forBytes=function(t,n,r){return new e(mh.of(t),n,r)},e.forByteStream=function(t,n,r){return void 0===r&&(r=!1),new e(t,n,r)},e}(yh),Ah=function(t){function e(e,n){var r=t.call(this,mh.fromPDFRawStream(e),e.dict.context)||this,i=e.dict;return r.alreadyParsed=!1,r.shouldWaitForTick=n||function(){return!1},r.firstOffset=i.lookup(Fo.of("First"),co).asNumber(),r.objectCount=i.lookup(Fo.of("N"),co).asNumber(),r}return n(e,t),e.prototype.parseIntoContext=function(){return i(this,void 0,void 0,(function(){var t,e,n,r,i,a,s,l;return o(this,(function(o){switch(o.label){case 0:if(this.alreadyParsed)throw new Xn("PDFObjectStreamParser","parseIntoContext");this.alreadyParsed=!0,t=this.parseOffsetsAndObjectNumbers(),e=0,n=t.length,o.label=1;case 1:return e<n?(r=t[e],i=r.objectNumber,a=r.offset,this.bytes.moveTo(this.firstOffset+a),s=this.parseObject(),l=Ro.of(i,0),this.context.assign(l,s),this.shouldWaitForTick()?[4,X()]:[3,3]):[3,4];case 2:o.sent(),o.label=3;case 3:return e++,[3,1];case 4:return[2]}}))}))},e.prototype.parseOffsetsAndObjectNumbers=function(){for(var t=[],e=0,n=this.objectCount;e<n;e++){this.skipWhitespaceAndComments();var r=this.parseRawInt();this.skipWhitespaceAndComments();var i=this.parseRawInt();t.push({objectNumber:r,offset:i})}return t},e.forStream=function(t,n){return new e(t,n)},e}(Ch),Th=function(){function t(t){this.alreadyParsed=!1,this.dict=t.dict,this.bytes=mh.fromPDFRawStream(t),this.context=this.dict.context;var e=this.dict.lookup(Fo.of("Size"),co),n=this.dict.lookup(Fo.of("Index"));if(n instanceof fo){this.subsections=[];for(var r=0,i=n.size();r<i;r+=2){var o=n.lookup(r+0,co).asNumber(),a=n.lookup(r+1,co).asNumber();this.subsections.push({firstObjectNumber:o,length:a})}}else this.subsections=[{firstObjectNumber:0,length:e.asNumber()}];var s=this.dict.lookup(Fo.of("W"),fo);this.byteWidths=[-1,-1,-1];for(r=0,i=s.size();r<i;r++)this.byteWidths[r]=s.lookup(r,co).asNumber()}return t.prototype.parseIntoContext=function(){if(this.alreadyParsed)throw new Xn("PDFXRefStreamParser","parseIntoContext");return this.alreadyParsed=!0,this.context.trailerInfo={Root:this.dict.get(Fo.of("Root")),Encrypt:this.dict.get(Fo.of("Encrypt")),Info:this.dict.get(Fo.of("Info")),ID:this.dict.get(Fo.of("ID"))},this.parseEntries()},t.prototype.parseEntries=function(){for(var t=[],e=this.byteWidths,n=e[0],r=e[1],i=e[2],o=0,a=this.subsections.length;o<a;o++)for(var s=this.subsections[o],l=s.firstObjectNumber,h=s.length,u=0;u<h;u++){for(var c=0,d=0,f=n;d<f;d++)c=c<<8|this.bytes.next();var p=0;for(d=0,f=r;d<f;d++)p=p<<8|this.bytes.next();var g=0;for(d=0,f=i;d<f;d++)g=g<<8|this.bytes.next();0===n&&(c=1);var v=l+u,y={ref:Ro.of(v,g),offset:p,deleted:0===c,inObjectStream:2===c};t.push(y)}return t},t.forStream=function(e){return new t(e)},t}(),Ph=function(t){function e(e,n,r,i){void 0===n&&(n=1/0),void 0===r&&(r=!1),void 0===i&&(i=!1);var o=t.call(this,mh.of(e),Io.create(),i)||this;return o.alreadyParsed=!1,o.parsedObjects=0,o.shouldWaitForTick=function(){return o.parsedObjects+=1,o.parsedObjects%o.objectsPerTick==0},o.objectsPerTick=n,o.throwOnInvalidObject=r,o}return n(e,t),e.prototype.parseDocument=function(){return i(this,void 0,void 0,(function(){var t,e;return o(this,(function(n){switch(n.label){case 0:if(this.alreadyParsed)throw new Xn("PDFParser","parseDocument");this.alreadyParsed=!0,this.context.header=this.parseHeader(),n.label=1;case 1:return this.bytes.done()?[3,3]:[4,this.parseDocumentSection()];case 2:if(n.sent(),(e=this.bytes.offset())===t)throw new gr(this.bytes.position());return t=e,[3,1];case 3:return this.maybeRecoverRoot(),this.context.lookup(Ro.of(0))&&(console.warn("Removing parsed object: 0 0 R"),this.context.delete(Ro.of(0))),[2,this.context]}}))}))},e.prototype.maybeRecoverRoot=function(){var t=function(t){return t instanceof Co&&t.lookup(Fo.of("Type"))===Fo.of("Catalog")};if(!t(this.context.lookup(this.context.trailerInfo.Root)))for(var e=this.context.enumerateIndirectObjects(),n=0,r=e.length;n<r;n++){var i=e[n],o=i[0];t(i[1])&&(this.context.trailerInfo.Root=o)}},e.prototype.parseHeader=function(){for(;!this.bytes.done();){if(this.matchKeyword(Sh.header)){var t=this.parseRawInt();this.bytes.assertNext(mr.Period);var e=this.parseRawInt(),n=ho.forVersion(t,e);return this.skipBinaryHeaderComment(),n}this.bytes.next()}throw new vr(this.bytes.position())},e.prototype.parseIndirectObjectHeader=function(){this.skipWhitespaceAndComments();var t=this.parseRawInt();this.skipWhitespaceAndComments();var e=this.parseRawInt();if(this.skipWhitespaceAndComments(),!this.matchKeyword(Sh.obj))throw new yr(this.bytes.position(),Sh.obj);return Ro.of(t,e)},e.prototype.matchIndirectObjectHeader=function(){var t=this.bytes.offset();try{return this.parseIndirectObjectHeader(),!0}catch(e){return this.bytes.moveTo(t),!1}},e.prototype.parseIndirectObject=function(){return i(this,void 0,void 0,(function(){var t,e;return o(this,(function(n){switch(n.label){case 0:return t=this.parseIndirectObjectHeader(),this.skipWhitespaceAndComments(),e=this.parseObject(),this.skipWhitespaceAndComments(),this.matchKeyword(Sh.endobj),e instanceof To&&e.dict.lookup(Fo.of("Type"))===Fo.of("ObjStm")?[4,Ah.forStream(e,this.shouldWaitForTick).parseIntoContext()]:[3,2];case 1:return n.sent(),[3,3];case 2:e instanceof To&&e.dict.lookup(Fo.of("Type"))===Fo.of("XRef")?Th.forStream(e).parseIntoContext():this.context.assign(t,e),n.label=3;case 3:return[2,t]}}))}))},e.prototype.tryToParseInvalidIndirectObject=function(){var t=this.bytes.position(),e="Trying to parse invalid object: "+JSON.stringify(t)+")";if(this.throwOnInvalidObject)throw new Error(e);console.warn(e);var n=this.parseIndirectObjectHeader();console.warn("Invalid object ref: "+n),this.skipWhitespaceAndComments();for(var r=this.bytes.offset(),i=!0;!this.bytes.done()&&(this.matchKeyword(Sh.endobj)&&(i=!1),i);)this.bytes.next();if(i)throw new dr(t);var o=this.bytes.offset()-Sh.endobj.length,a=Ho.of(this.bytes.slice(r,o));return this.context.assign(n,a),n},e.prototype.parseIndirectObjects=function(){return i(this,void 0,void 0,(function(){var t;return o(this,(function(e){switch(e.label){case 0:this.skipWhitespaceAndComments(),e.label=1;case 1:if(this.bytes.done()||!uh[this.bytes.peek()])return[3,8];t=this.bytes.offset(),e.label=2;case 2:return e.trys.push([2,4,,5]),[4,this.parseIndirectObject()];case 3:return e.sent(),[3,5];case 4:return e.sent(),this.bytes.moveTo(t),this.tryToParseInvalidIndirectObject(),[3,5];case 5:return this.skipWhitespaceAndComments(),this.skipJibberish(),this.shouldWaitForTick()?[4,X()]:[3,7];case 6:e.sent(),e.label=7;case 7:return[3,1];case 8:return[2]}}))}))},e.prototype.maybeParseCrossRefSection=function(){if(this.skipWhitespaceAndComments(),this.matchKeyword(Sh.xref)){this.skipWhitespaceAndComments();for(var t=-1,e=Wo.createEmpty();!this.bytes.done()&&uh[this.bytes.peek()];){var n=this.parseRawInt();this.skipWhitespaceAndComments();var r=this.parseRawInt();this.skipWhitespaceAndComments();var i=this.bytes.peek();if(i===mr.n||i===mr.f){var o=Ro.of(t,r);this.bytes.next()===mr.n?e.addEntry(o,n):e.addDeletedEntry(o,n),t+=1}else t=n;this.skipWhitespaceAndComments()}return e}},e.prototype.maybeParseTrailerDict=function(){if(this.skipWhitespaceAndComments(),this.matchKeyword(Sh.trailer)){this.skipWhitespaceAndComments();var t=this.parseDict(),e=this.context;e.trailerInfo={Root:t.get(Fo.of("Root"))||e.trailerInfo.Root,Encrypt:t.get(Fo.of("Encrypt"))||e.trailerInfo.Encrypt,Info:t.get(Fo.of("Info"))||e.trailerInfo.Info,ID:t.get(Fo.of("ID"))||e.trailerInfo.ID}}},e.prototype.maybeParseTrailer=function(){if(this.skipWhitespaceAndComments(),this.matchKeyword(Sh.startxref)){this.skipWhitespaceAndComments();var t=this.parseRawInt();return this.skipWhitespace(),this.matchKeyword(Sh.eof),this.skipWhitespaceAndComments(),this.matchKeyword(Sh.eof),this.skipWhitespaceAndComments(),qo.forLastCrossRefSectionOffset(t)}},e.prototype.parseDocumentSection=function(){return i(this,void 0,void 0,(function(){return o(this,(function(t){switch(t.label){case 0:return[4,this.parseIndirectObjects()];case 1:return t.sent(),this.maybeParseCrossRefSection(),this.maybeParseTrailerDict(),this.maybeParseTrailer(),this.skipJibberish(),[2]}}))}))},e.prototype.skipJibberish=function(){for(this.skipWhitespaceAndComments();!this.bytes.done();){var t=this.bytes.offset(),e=this.bytes.peek();if(e>=mr.Space&&e<=mr.Tilde&&(this.matchKeyword(Sh.xref)||this.matchKeyword(Sh.trailer)||this.matchKeyword(Sh.startxref)||this.matchIndirectObjectHeader())){this.bytes.moveTo(t);break}this.bytes.next()}},e.prototype.skipBinaryHeaderComment=function(){this.skipWhitespaceAndComments();try{var t=this.bytes.offset();this.parseIndirectObjectHeader(),this.bytes.moveTo(t)}catch(t){this.bytes.next(),this.skipWhitespaceAndComments()}},e.forBytesWithOptions=function(t,n,r,i){return new e(t,n,r,i)},e}(Ch),zh=function(t){return 1<<t};(ph=t.AnnotationFlags||(t.AnnotationFlags={}))[ph.Invisible=zh(0)]="Invisible",ph[ph.Hidden=zh(1)]="Hidden",ph[ph.Print=zh(2)]="Print",ph[ph.NoZoom=zh(3)]="NoZoom",ph[ph.NoRotate=zh(4)]="NoRotate",ph[ph.NoView=zh(5)]="NoView",ph[ph.ReadOnly=zh(6)]="ReadOnly",ph[ph.Locked=zh(7)]="Locked",ph[ph.ToggleNoView=zh(8)]="ToggleNoView",ph[ph.LockedContents=zh(9)]="LockedContents";var Rh,Oh=function(t){return t instanceof Fo?t:Fo.of(t)},Dh=function(t){return t instanceof co?t:co.of(t)},Bh=function(t){return t instanceof co?t.asNumber():t};(Rh=t.RotationTypes||(t.RotationTypes={})).Degrees="degrees",Rh.Radians="radians";var Nh,Eh=function(e){return On(e,"degreeAngle",["number"]),{type:t.RotationTypes.Degrees,angle:e}},jh=t.RotationTypes.Radians,Mh=t.RotationTypes.Degrees,Ih=function(t){return t*Math.PI/180},Uh=function(t){return 180*t/Math.PI},Vh=function(t){return t.type===jh?t.angle:t.type===Mh?Ih(t.angle):dt("Invalid rotation: "+JSON.stringify(t))},Wh=function(t){return t.type===jh?Uh(t.angle):t.type===Mh?t.angle:dt("Invalid rotation: "+JSON.stringify(t))},qh=function(t){void 0===t&&(t=0);var e=t/90%4;return 0===e?0:1===e?90:2===e?180:3===e?270:0},Lh=function(t,e){void 0===e&&(e=0);var n=qh(e);return 90===n||270===n?{width:t.height,height:t.width}:{width:t.width,height:t.height}},Kh=function(t,e,n){void 0===e&&(e=0),void 0===n&&(n=0);var r=t.x,i=t.y,o=t.width,a=t.height,s=qh(n),l=e/2;return 0===s?{x:r-l,y:i-l,width:o,height:a}:90===s?{x:r-a+l,y:i-l,width:a,height:o}:180===s?{x:r-o+l,y:i-a+l,width:o,height:a}:270===s?{x:r-l,y:i-o+l,width:a,height:o}:{x:r-l,y:i-l,width:o,height:a}},Gh=function(){return Oo.of(Bo.ClipNonZero)},Hh=Math.cos,_h=Math.sin,Xh=Math.tan,Zh=function(t,e,n,r,i,o){return Oo.of(Bo.ConcatTransformationMatrix,[Dh(t),Dh(e),Dh(n),Dh(r),Dh(i),Dh(o)])},Yh=function(t,e){return Zh(1,0,0,1,t,e)},Jh=function(t,e){return Zh(t,0,0,e,0,0)},Qh=function(t){return Zh(Hh(Bh(t)),_h(Bh(t)),-_h(Bh(t)),Hh(Bh(t)),0,0)},$h=function(t){return Qh(Ih(Bh(t)))},tu=function(t,e){return Zh(1,Xh(Bh(t)),Xh(Bh(e)),1,0,0)},eu=function(t,e){return Oo.of(Bo.SetLineDashPattern,["["+t.map(Dh).join(" ")+"]",Dh(e)])};(Nh=t.LineCapStyle||(t.LineCapStyle={}))[Nh.Butt=0]="Butt",Nh[Nh.Round=1]="Round",Nh[Nh.Projecting=2]="Projecting";var nu,ru=function(t){return Oo.of(Bo.SetLineCapStyle,[Dh(t)])};(nu=t.LineJoinStyle||(t.LineJoinStyle={}))[nu.Miter=0]="Miter",nu[nu.Round=1]="Round",nu[nu.Bevel=2]="Bevel";var iu,ou=function(t){return Oo.of(Bo.SetGraphicsStateParams,[Oh(t)])},au=function(){return Oo.of(Bo.PushGraphicsState)},su=function(){return Oo.of(Bo.PopGraphicsState)},lu=function(t){return Oo.of(Bo.SetLineWidth,[Dh(t)])},hu=function(t,e,n,r,i,o){return Oo.of(Bo.AppendBezierCurve,[Dh(t),Dh(e),Dh(n),Dh(r),Dh(i),Dh(o)])},uu=function(t,e,n,r){return Oo.of(Bo.CurveToReplicateInitialPoint,[Dh(t),Dh(e),Dh(n),Dh(r)])},cu=function(){return Oo.of(Bo.ClosePath)},du=function(t,e){return Oo.of(Bo.MoveTo,[Dh(t),Dh(e)])},fu=function(t,e){return Oo.of(Bo.LineTo,[Dh(t),Dh(e)])},pu=function(t,e,n,r){return Oo.of(Bo.AppendRectangle,[Dh(t),Dh(e),Dh(n),Dh(r)])},gu=function(){return Oo.of(Bo.StrokePath)},vu=function(){return Oo.of(Bo.FillNonZero)},yu=function(){return Oo.of(Bo.FillNonZeroAndStroke)},mu=function(){return Oo.of(Bo.EndPath)},bu=function(){return Oo.of(Bo.NextLine)},wu=function(t){return Oo.of(Bo.ShowText,[t])},xu=function(){return Oo.of(Bo.BeginText)},ku=function(){return Oo.of(Bo.EndText)},Fu=function(t,e){return Oo.of(Bo.SetFontAndSize,[Oh(t),Dh(e)])},Su=function(t){return Oo.of(Bo.SetTextLineHeight,[Dh(t)])};(iu=t.TextRenderingMode||(t.TextRenderingMode={}))[iu.Fill=0]="Fill",iu[iu.Outline=1]="Outline",iu[iu.FillAndOutline=2]="FillAndOutline",iu[iu.Invisible=3]="Invisible",iu[iu.FillAndClip=4]="FillAndClip",iu[iu.OutlineAndClip=5]="OutlineAndClip",iu[iu.FillAndOutlineAndClip=6]="FillAndOutlineAndClip",iu[iu.Clip=7]="Clip";var Cu,Au=function(t,e,n,r,i,o){return Oo.of(Bo.SetTextMatrix,[Dh(t),Dh(e),Dh(n),Dh(r),Dh(i),Dh(o)])},Tu=function(t,e,n,r,i){return Au(Hh(Bh(t)),_h(Bh(t))+Xh(Bh(e)),-_h(Bh(t))+Xh(Bh(n)),Hh(Bh(t)),r,i)},Pu=function(t){return Oo.of(Bo.DrawObject,[Oh(t)])},zu=function(t){return Oo.of(Bo.NonStrokingColorGray,[Dh(t)])},Ru=function(t){return Oo.of(Bo.StrokingColorGray,[Dh(t)])},Ou=function(t,e,n){return Oo.of(Bo.NonStrokingColorRgb,[Dh(t),Dh(e),Dh(n)])},Du=function(t,e,n){return Oo.of(Bo.StrokingColorRgb,[Dh(t),Dh(e),Dh(n)])},Bu=function(t,e,n,r){return Oo.of(Bo.NonStrokingColorCmyk,[Dh(t),Dh(e),Dh(n),Dh(r)])},Nu=function(t,e,n,r){return Oo.of(Bo.StrokingColorCmyk,[Dh(t),Dh(e),Dh(n),Dh(r)])},Eu=function(t){return Oo.of(Bo.BeginMarkedContent,[Oh(t)])},ju=function(){return Oo.of(Bo.EndMarkedContent)};(Cu=t.ColorTypes||(t.ColorTypes={})).Grayscale="Grayscale",Cu.RGB="RGB",Cu.CMYK="CMYK";var Mu,Iu=function(e){return Nn(e,"gray",0,1),{type:t.ColorTypes.Grayscale,gray:e}},Uu=function(e,n,r){return Nn(e,"red",0,1),Nn(n,"green",0,1),Nn(r,"blue",0,1),{type:t.ColorTypes.RGB,red:e,green:n,blue:r}},Vu=function(e,n,r,i){return Nn(e,"cyan",0,1),Nn(n,"magenta",0,1),Nn(r,"yellow",0,1),Nn(i,"key",0,1),{type:t.ColorTypes.CMYK,cyan:e,magenta:n,yellow:r,key:i}},Wu=t.ColorTypes.Grayscale,qu=t.ColorTypes.RGB,Lu=t.ColorTypes.CMYK,Ku=function(t){return t.type===Wu?zu(t.gray):t.type===qu?Ou(t.red,t.green,t.blue):t.type===Lu?Bu(t.cyan,t.magenta,t.yellow,t.key):dt("Invalid color: "+JSON.stringify(t))},Gu=function(t){return t.type===Wu?Ru(t.gray):t.type===qu?Du(t.red,t.green,t.blue):t.type===Lu?Nu(t.cyan,t.magenta,t.yellow,t.key):dt("Invalid color: "+JSON.stringify(t))},Hu=function(t,e){return void 0===e&&(e=1),1===(null==t?void 0:t.length)?Iu(t[0]*e):3===(null==t?void 0:t.length)?Uu(t[0]*e,t[1]*e,t[2]*e):4===(null==t?void 0:t.length)?Vu(t[0]*e,t[1]*e,t[2]*e,t[3]*e):void 0},_u=function(t){return t.type===Wu?[t.gray]:t.type===qu?[t.red,t.green,t.blue]:t.type===Lu?[t.cyan,t.magenta,t.yellow,t.key]:dt("Invalid color: "+JSON.stringify(t))},Xu=0,Zu=0,Yu=0,Ju=0,Qu=0,$u=0,tc=new Map([["A",7],["a",7],["C",6],["c",6],["H",1],["h",1],["L",2],["l",2],["M",2],["m",2],["Q",4],["q",4],["S",4],["s",4],["T",2],["t",2],["V",1],["v",1],["Z",0],["z",0]]),ec={M:function(t){return Xu=t[0],Zu=t[1],Yu=Ju=null,Qu=Xu,$u=Zu,du(Xu,Zu)},m:function(t){return Xu+=t[0],Zu+=t[1],Yu=Ju=null,Qu=Xu,$u=Zu,du(Xu,Zu)},C:function(t){return Xu=t[4],Zu=t[5],Yu=t[2],Ju=t[3],hu(t[0],t[1],t[2],t[3],t[4],t[5])},c:function(t){var e=hu(t[0]+Xu,t[1]+Zu,t[2]+Xu,t[3]+Zu,t[4]+Xu,t[5]+Zu);return Yu=Xu+t[2],Ju=Zu+t[3],Xu+=t[4],Zu+=t[5],e},S:function(t){null!==Yu&&null!==Ju||(Yu=Xu,Ju=Zu);var e=hu(Xu-(Yu-Xu),Zu-(Ju-Zu),t[0],t[1],t[2],t[3]);return Yu=t[0],Ju=t[1],Xu=t[2],Zu=t[3],e},s:function(t){null!==Yu&&null!==Ju||(Yu=Xu,Ju=Zu);var e=hu(Xu-(Yu-Xu),Zu-(Ju-Zu),Xu+t[0],Zu+t[1],Xu+t[2],Zu+t[3]);return Yu=Xu+t[0],Ju=Zu+t[1],Xu+=t[2],Zu+=t[3],e},Q:function(t){return Yu=t[0],Ju=t[1],Xu=t[2],Zu=t[3],uu(t[0],t[1],Xu,Zu)},q:function(t){var e=uu(t[0]+Xu,t[1]+Zu,t[2]+Xu,t[3]+Zu);return Yu=Xu+t[0],Ju=Zu+t[1],Xu+=t[2],Zu+=t[3],e},T:function(t){null===Yu||null===Ju?(Yu=Xu,Ju=Zu):(Yu=Xu-(Yu-Xu),Ju=Zu-(Ju-Zu));var e=uu(Yu,Ju,t[0],t[1]);return Yu=Xu-(Yu-Xu),Ju=Zu-(Ju-Zu),Xu=t[0],Zu=t[1],e},t:function(t){null===Yu||null===Ju?(Yu=Xu,Ju=Zu):(Yu=Xu-(Yu-Xu),Ju=Zu-(Ju-Zu));var e=uu(Yu,Ju,Xu+t[0],Zu+t[1]);return Xu+=t[0],Zu+=t[1],e},A:function(t){var e=nc(Xu,Zu,t);return Xu=t[5],Zu=t[6],e},a:function(t){t[5]+=Xu,t[6]+=Zu;var e=nc(Xu,Zu,t);return Xu=t[5],Zu=t[6],e},L:function(t){return Xu=t[0],Zu=t[1],Yu=Ju=null,fu(Xu,Zu)},l:function(t){return Xu+=t[0],Zu+=t[1],Yu=Ju=null,fu(Xu,Zu)},H:function(t){return Xu=t[0],Yu=Ju=null,fu(Xu,Zu)},h:function(t){return Xu+=t[0],Yu=Ju=null,fu(Xu,Zu)},V:function(t){return Zu=t[0],Yu=Ju=null,fu(Xu,Zu)},v:function(t){return Zu+=t[0],Yu=Ju=null,fu(Xu,Zu)},Z:function(){var t=cu();return Xu=Qu,Zu=$u,t},z:function(){var t=cu();return Xu=Qu,Zu=$u,t}},nc=function(t,e,n){for(var r=n[0],i=n[1],o=n[2],a=n[3],s=n[4],l=n[5],h=n[6],u=[],c=0,d=rc(l,h,r,i,a,s,o,t,e);c<d.length;c++){var f=d[c],p=ic.apply(void 0,f);u.push(hu.apply(void 0,p))}return u},rc=function(t,e,n,r,i,o,a,s,l){var h=a*(Math.PI/180),u=Math.sin(h),c=Math.cos(h);n=Math.abs(n),r=Math.abs(r);var d=(Yu=c*(s-t)*.5+u*(l-e)*.5)*Yu/(n*n)+(Ju=c*(l-e)*.5-u*(s-t)*.5)*Ju/(r*r);d>1&&(n*=d=Math.sqrt(d),r*=d);var f=c/n,p=u/n,g=-u/r,v=c/r,y=f*s+p*l,m=g*s+v*l,b=f*t+p*e,w=g*t+v*e,x=1/((b-y)*(b-y)+(w-m)*(w-m))-.25;x<0&&(x=0);var k=Math.sqrt(x);o===i&&(k=-k);var F=.5*(y+b)-k*(w-m),S=.5*(m+w)+k*(b-y),C=Math.atan2(m-S,y-F),A=Math.atan2(w-S,b-F)-C;A<0&&1===o?A+=2*Math.PI:A>0&&0===o&&(A-=2*Math.PI);for(var T=Math.ceil(Math.abs(A/(.5*Math.PI+.001))),P=[],z=0;z<T;z++){var R=C+z*A/T,O=C+(z+1)*A/T;P[z]=[F,S,R,O,n,r,u,c]}return P},ic=function(t,e,n,r,i,o,a,s){var l=s*i,h=-a*o,u=a*i,c=s*o,d=.5*(r-n),f=8/3*Math.sin(.5*d)*Math.sin(.5*d)/Math.sin(d),p=t+Math.cos(n)-f*Math.sin(n),g=e+Math.sin(n)+f*Math.cos(n),v=t+Math.cos(r),y=e+Math.sin(r),m=v+f*Math.sin(r),b=y-f*Math.cos(r);return[l*p+h*g,u*p+c*g,l*m+h*b,u*m+c*b,l*v+h*y,u*v+c*y]},oc=function(t){return function(t){Xu=Zu=Yu=Ju=Qu=$u=0;for(var e=[],n=0;n<t.length;n++){var r=t[n];if(r.cmd&&"function"==typeof ec[r.cmd]){var i=ec[r.cmd](r.args);Array.isArray(i)?e=e.concat(i):e.push(i)}}return e}(function(t){for(var e,n=[],r=[],i="",o=!1,a=0,s=0,l=t;s<l.length;s++){var h=l[s];if(tc.has(h))a=tc.get(h),e&&(i.length>0&&(r[r.length]=+i),n[n.length]={cmd:e,args:r},r=[],i="",o=!1),e=h;else if([" ",","].includes(h)||"-"===h&&i.length>0&&"e"!==i[i.length-1]||"."===h&&o){if(0===i.length)continue;r.length===a?(n[n.length]={cmd:e,args:r},r=[+i],"M"===e&&(e="L"),"m"===e&&(e="l")):r[r.length]=+i,o="."===h,i=["-","."].includes(h)?h:""}else i+=h,"."===h&&(o=!0)}return i.length>0&&(r.length===a?(n[n.length]={cmd:e,args:r},r=[+i],"M"===e&&(e="L"),"m"===e&&(e="l")):r[r.length]=+i),n[n.length]={cmd:e,args:r},n}(t))},ac=function(t,e){for(var n=[au(),e.graphicsState&&ou(e.graphicsState),xu(),Ku(e.color),Fu(e.font,e.size),Su(e.lineHeight),Tu(Vh(e.rotate),Vh(e.xSkew),Vh(e.ySkew),e.x,e.y)].filter(Boolean),r=0,i=t.length;r<i;r++)n.push(wu(t[r]),bu());return n.push(ku(),su()),n},sc=function(t,e){return[au(),e.graphicsState&&ou(e.graphicsState),Yh(e.x,e.y),Qh(Vh(e.rotate)),Jh(e.width,e.height),tu(Vh(e.xSkew),Vh(e.ySkew)),Pu(t),su()].filter(Boolean)},lc=function(t,e){return[au(),e.graphicsState&&ou(e.graphicsState),Yh(e.x,e.y),Qh(Vh(e.rotate)),Jh(e.xScale,e.yScale),tu(Vh(e.xSkew),Vh(e.ySkew)),Pu(t),su()].filter(Boolean)},hc=function(t){var e,n;return[au(),t.graphicsState&&ou(t.graphicsState),t.color&&Gu(t.color),lu(t.thickness),eu(null!==(e=t.dashArray)&&void 0!==e?e:[],null!==(n=t.dashPhase)&&void 0!==n?n:0),du(t.start.x,t.start.y),t.lineCap&&ru(t.lineCap),du(t.start.x,t.start.y),fu(t.end.x,t.end.y),gu(),su()].filter(Boolean)},uc=function(t){var e,n;return[au(),t.graphicsState&&ou(t.graphicsState),t.color&&Ku(t.color),t.borderColor&&Gu(t.borderColor),lu(t.borderWidth),t.borderLineCap&&ru(t.borderLineCap),eu(null!==(e=t.borderDashArray)&&void 0!==e?e:[],null!==(n=t.borderDashPhase)&&void 0!==n?n:0),Yh(t.x,t.y),Qh(Vh(t.rotate)),tu(Vh(t.xSkew),Vh(t.ySkew)),du(0,0),fu(0,t.height),fu(t.width,t.height),fu(t.width,0),cu(),t.color&&t.borderWidth?yu():t.color?vu():t.borderColor?gu():cu(),su()].filter(Boolean)},cc=(Math.sqrt(2)-1)/3*4,dc=function(t){var e=Bh(t.x),n=Bh(t.y),r=Bh(t.xScale),i=Bh(t.yScale),o=r*cc,a=i*cc,s=(e-=r)+2*r,l=(n-=i)+2*i,h=e+r,u=n+i;return[au(),du(e,u),hu(e,u-a,h-o,n,h,n),hu(h+o,n,s,u-a,s,u),hu(s,u+a,h+o,l,h,l),hu(h-o,l,e,u+a,e,u),su()]},fc=function(t){var e,n,r,i,o,s,l,h,u,c,d,f,p,g,v,y;return a([au(),t.graphicsState&&ou(t.graphicsState),t.color&&Ku(t.color),t.borderColor&&Gu(t.borderColor),lu(t.borderWidth),t.borderLineCap&&ru(t.borderLineCap),eu(null!==(e=t.borderDashArray)&&void 0!==e?e:[],null!==(n=t.borderDashPhase)&&void 0!==n?n:0)],void 0===t.rotate?dc({x:t.x,y:t.y,xScale:t.xScale,yScale:t.yScale}):(i={x:t.x,y:t.y,xScale:t.xScale,yScale:t.yScale,rotate:null!==(r=t.rotate)&&void 0!==r?r:Eh(0)},o=Bh(i.x),s=Bh(i.y),l=Bh(i.xScale),h=Bh(i.yScale),u=-l,c=-h,d=l*cc,f=h*cc,p=u+2*l,g=c+2*h,v=u+l,y=c+h,[Yh(o,s),Qh(Vh(i.rotate)),du(u,y),hu(u,y-f,v-d,c,v,c),hu(v+d,c,p,y-f,p,y),hu(p,y+f,v+d,g,v,g),hu(v-d,g,u,y+f,u,y)]),[t.color&&t.borderWidth?yu():t.color?vu():t.borderColor?gu():cu(),su()]).filter(Boolean)},pc=function(t,e){var n,r,i;return a([au(),e.graphicsState&&ou(e.graphicsState),Yh(e.x,e.y),Qh(Vh(null!==(n=e.rotate)&&void 0!==n?n:Eh(0))),e.scale?Jh(e.scale,-e.scale):Jh(1,-1),e.color&&Ku(e.color),e.borderColor&&Gu(e.borderColor),e.borderWidth&&lu(e.borderWidth),e.borderLineCap&&ru(e.borderLineCap),eu(null!==(r=e.borderDashArray)&&void 0!==r?r:[],null!==(i=e.borderDashPhase)&&void 0!==i?i:0)],oc(t),[e.color&&e.borderWidth?yu():e.color?vu():e.borderColor?gu():cu(),su()]).filter(Boolean)},gc=function(t){var e=Bh(t.size);return[au(),t.color&&Gu(t.color),lu(t.thickness),Yh(t.x,t.y),du(-.675*e,(.3995/.965-.49)*e),fu(-.25*e,-.49*e),fu(.69*e,.475*e),gu(),su()].filter(Boolean)},vc=function(t){return 0===t.rotation?[Yh(0,0),$h(0)]:90===t.rotation?[Yh(t.width,0),$h(90)]:180===t.rotation?[Yh(t.width,t.height),$h(180)]:270===t.rotation?[Yh(0,t.height),$h(270)]:[]},yc=function(t){var e=uc({x:t.x,y:t.y,width:t.width,height:t.height,borderWidth:t.borderWidth,color:t.color,borderColor:t.borderColor,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)});if(!t.filled)return e;var n=Bh(t.width),r=Bh(t.height),i=Math.min(n,r)/2,o=gc({x:n/2,y:r/2,size:i,thickness:t.thickness,color:t.markColor});return a([au()],e,o,[su()])},mc=function(t){var e=Bh(t.width),n=Bh(t.height),r=Math.min(e,n)/2,i=fc({x:t.x,y:t.y,xScale:r,yScale:r,color:t.color,borderColor:t.borderColor,borderWidth:t.borderWidth});if(!t.filled)return i;var o=fc({x:t.x,y:t.y,xScale:.45*r,yScale:.45*r,color:t.dotColor,borderColor:void 0,borderWidth:0});return a([au()],i,o,[su()])},bc=function(t){var e=Bh(t.x),n=Bh(t.y),r=Bh(t.width),i=Bh(t.height),o=uc({x:e,y:n,width:r,height:i,borderWidth:t.borderWidth,color:t.color,borderColor:t.borderColor,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)}),s=wc(t.textLines,{color:t.textColor,font:t.font,size:t.fontSize,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)});return a([au()],o,s,[su()])},wc=function(t,e){for(var n=[xu(),Ku(e.color),Fu(e.font,e.size)],r=0,i=t.length;r<i;r++){var o=t[r],a=o.encoded,s=o.x,l=o.y;n.push(Tu(Vh(e.rotate),Vh(e.xSkew),Vh(e.ySkew),s,l),wu(a))}return n.push(ku()),n},xc=function(t){var e=Bh(t.x),n=Bh(t.y),r=Bh(t.width),i=Bh(t.height),o=Bh(t.borderWidth),s=Bh(t.padding),l=e+o/2+s,h=n+o/2+s,u=r-2*(o/2+s),c=i-2*(o/2+s),d=[du(l,h),fu(l,h+c),fu(l+u,h+c),fu(l+u,h),cu(),Gh(),mu()],f=uc({x:e,y:n,width:r,height:i,borderWidth:t.borderWidth,color:t.color,borderColor:t.borderColor,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)}),p=wc(t.textLines,{color:t.textColor,font:t.font,size:t.fontSize,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)}),g=a([Eu("Tx"),au()],p,[su(),ju()]);return a([au()],f,d,g,[su()])},kc=function(t){for(var e=Bh(t.x),n=Bh(t.y),r=Bh(t.width),i=Bh(t.height),o=Bh(t.lineHeight),s=Bh(t.borderWidth),l=Bh(t.padding),h=e+s/2+l,u=n+s/2+l,c=r-2*(s/2+l),d=i-2*(s/2+l),f=[du(h,u),fu(h,u+d),fu(h+c,u+d),fu(h+c,u),cu(),Gh(),mu()],p=uc({x:e,y:n,width:r,height:i,borderWidth:t.borderWidth,color:t.color,borderColor:t.borderColor,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)}),g=[],v=0,y=t.selectedLines.length;v<y;v++){var m=t.textLines[t.selectedLines[v]];g.push.apply(g,uc({x:m.x-l,y:m.y-(o-m.height)/2,width:r-s,height:m.height+(o-m.height)/2,borderWidth:0,color:t.selectedColor,borderColor:void 0,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)}))}var b=wc(t.textLines,{color:t.textColor,font:t.font,size:t.fontSize,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)}),w=a([Eu("Tx"),au()],b,[su(),ju()]);return a([au()],p,g,f,w,[su()])},Fc=function(t){function e(){return t.call(this,"Input document to `PDFDocument.load` is encrypted. You can use `PDFDocument.load(..., { ignoreEncryption: true })` if you wish to load the document anyways.")||this}return n(e,t),e}(Error),Sc=function(t){function e(){return t.call(this,"Input to `PDFDocument.embedFont` was a custom font, but no `fontkit` instance was found. You must register a `fontkit` instance with `PDFDocument.registerFontkit(...)` before embedding custom fonts.")||this}return n(e,t),e}(Error),Cc=function(t){function e(){return t.call(this,"A `page` passed to `PDFDocument.addPage` or `PDFDocument.insertPage` was from a different (foreign) PDF document. If you want to copy pages from one PDFDocument to another, you must use `PDFDocument.copyPages(...)` to copy the pages before adding or inserting them.")||this}return n(e,t),e}(Error),Ac=function(t){function e(){return t.call(this,"PDFDocument has no pages so `PDFDocument.removePage` cannot be called")||this}return n(e,t),e}(Error),Tc=function(t){function e(e){var n='PDFDocument has no form field with the name "'+e+'"';return t.call(this,n)||this}return n(e,t),e}(Error),Pc=function(t){function e(e,n,r){var i,o,a='Expected field "'+e+'" to be of type '+(null==n?void 0:n.name)+", but it is actually of type "+(null!==(o=null===(i=null==r?void 0:r.constructor)||void 0===i?void 0:i.name)&&void 0!==o?o:r);return t.call(this,a)||this}return n(e,t),e}(Error),zc=function(t){function e(e){var n='Failed to select check box due to missing onValue: "'+e+'"';return t.call(this,n)||this}return n(e,t),e}(Error),Rc=function(t){function e(e){var n='A field already exists with the specified name: "'+e+'"';return t.call(this,n)||this}return n(e,t),e}(Error),Oc=function(t){function e(e){var n='Field name contains invalid component: "'+e+'"';return t.call(this,n)||this}return n(e,t),e}(Error),Dc=function(t){function e(e){var n='A non-terminal field already exists with the specified name: "'+e+'"';return t.call(this,n)||this}return n(e,t),e}(Error),Bc=function(t){function e(e){var n="Reading rich text fields is not supported: Attempted to read rich text field: "+e;return t.call(this,n)||this}return n(e,t),e}(Error),Nc=function(t){function e(e,n){var r="Failed to layout combed text as lineLength="+e+" is greater than cellCount="+n;return t.call(this,r)||this}return n(e,t),e}(Error),Ec=function(t){function e(e,n,r){var i="Attempted to set text with length="+e+" for TextField with maxLength="+n+" and name="+r;return t.call(this,i)||this}return n(e,t),e}(Error),jc=function(t){function e(e,n,r){var i="Attempted to set maxLength="+n+", which is less than "+e+", the length of this field's current value (name="+r+")";return t.call(this,i)||this}return n(e,t),e}(Error);(Mu=t.TextAlignment||(t.TextAlignment={}))[Mu.Left=0]="Left",Mu[Mu.Center=1]="Center",Mu[Mu.Right=2]="Right";var Mc,Ic=function(t,e,n,r){void 0===r&&(r=!1);for(var i=4;i<500;){for(var o=0,a=0,s=t.length;a<s;a++){o+=1;for(var l=t[a].split(" "),h=n.width,u=0,c=l.length;u<c;u++){var d=u===c-1?l[u]:l[u]+" ",f=e.widthOfTextAtSize(d,i);(h-=f)<=0&&(o+=1,h=n.width-f)}}if(!r&&o>t.length)return i-1;var p=e.heightAtSize(i);if((p+.2*p)*o>Math.abs(n.height))return i-1;i+=1}return i},Uc=function(t){for(var e=t.length;e>0;e--)if(/\s/.test(t[e]))return e},Vc=function(t,e,n,r){for(var i,o=t.length;o>0;){var a=t.substring(0,o),s=n.encodeText(a),l=n.widthOfTextAtSize(a,r);if(l<e)return{line:a,encoded:s,width:l,remainder:t.substring(o)||void 0};o=null!==(i=Uc(a))&&void 0!==i?i:0}return{line:t,encoded:n.encodeText(t),width:n.widthOfTextAtSize(t,r),remainder:void 0}},Wc=function(e,n){var r=n.alignment,i=n.fontSize,o=n.font,a=n.bounds,s=T(S(e));void 0!==i&&0!==i||(i=Ic(s,o,a,!0));for(var l=o.heightAtSize(i),h=l+.2*l,u=[],c=a.x,d=a.y,f=a.x+a.width,p=a.y+a.height,g=a.y+a.height,v=0,y=s.length;v<y;v++)for(var m=s[v];void 0!==m;){var b=Vc(m,a.width,o,i),w=b.line,x=b.encoded,k=b.width,F=b.remainder,C=r===t.TextAlignment.Left?a.x:r===t.TextAlignment.Center?a.x+a.width/2-k/2:r===t.TextAlignment.Right?a.x+a.width-k:a.x;C<c&&(c=C),(g-=h)<d&&(d=g),C+k>f&&(f=C+k),g+l>p&&(p=g+l),u.push({text:w,encoded:x,width:k,height:l,x:C,y:g}),m=null==F?void 0:F.trim()}return{fontSize:i,lineHeight:h,lines:u,bounds:{x:c,y:d,width:f-c,height:p-d}}},qc=function(t,e){var n=e.fontSize,r=e.font,i=e.bounds,o=e.cellCount,a=P(S(t));if(a.length>o)throw new Nc(a.length,o);void 0!==n&&0!==n||(n=function(t,e,n,r){for(var i=n.width/r,o=n.height,a=4,s=R(t);a<500;){for(var l=0,h=s.length;l<h;l++){var u=s[l];if(e.widthOfTextAtSize(u,a)>.75*i)return a-1}if(e.heightAtSize(a,{descender:!1})>o)return a-1;a+=1}return a}(a,r,i,o));for(var s=i.width/o,l=r.heightAtSize(n,{descender:!1}),h=i.y+(i.height/2-l/2),u=[],c=i.x,d=i.y,f=i.x+i.width,p=i.y+i.height,g=0,v=0;g<o;){var y=z(a,v),m=y[0],b=y[1],w=r.encodeText(m),x=r.widthOfTextAtSize(m,n),k=i.x+(s*g+s/2)-x/2;k<c&&(c=k),h<d&&(d=h),k+x>f&&(f=k+x),h+l>p&&(p=h+l),u.push({text:a,encoded:w,width:x,height:l,x:k,y:h}),g+=1,v+=b}return{fontSize:n,cells:u,bounds:{x:c,y:d,width:f-c,height:p-d}}},Lc=function(e,n){var r=n.alignment,i=n.fontSize,o=n.font,a=n.bounds,s=P(S(e));void 0!==i&&0!==i||(i=Ic([s],o,a));var l=o.encodeText(s),h=o.widthOfTextAtSize(s,i),u=o.heightAtSize(i,{descender:!1}),c=r===t.TextAlignment.Left?a.x:r===t.TextAlignment.Center?a.x+a.width/2-h/2:r===t.TextAlignment.Right?a.x+a.width-h:a.x,d=a.y+(a.height/2-u/2);return{fontSize:i,line:{text:s,encoded:l,width:h,height:u,x:c,y:d},bounds:{x:c,y:d,width:h,height:u}}},Kc=function(t){return"normal"in t?t:{normal:t}},Gc=/\/([^\0\t\n\f\r\ ]+)[\0\t\n\f\r\ ]+(\d*\.\d+|\d+)[\0\t\n\f\r\ ]+Tf/,Hc=function(t){var e,n,r=null!==(e=t.getDefaultAppearance())&&void 0!==e?e:"",i=null!==(n=N(r,Gc).match)&&void 0!==n?n:[],o=Number(i[2]);return isFinite(o)?o:void 0},_c=/(\d*\.\d+|\d+)[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]+(g|rg|k)/,Xc=function(t){var e,n=null!==(e=t.getDefaultAppearance())&&void 0!==e?e:"",r=N(n,_c).match,i=null!=r?r:[],o=i[1],a=i[2],s=i[3],l=i[4],h=i[5];return"g"===h&&o?Iu(Number(o)):"rg"===h&&o&&a&&s?Uu(Number(o),Number(a),Number(s)):"k"===h&&o&&a&&s&&l?Vu(Number(o),Number(a),Number(s),Number(l)):void 0},Zc=function(t,e,n,r){var i;void 0===r&&(r=0);var o=[Ku(e).toString(),Fu(null!==(i=null==n?void 0:n.name)&&void 0!==i?i:"dummy__noop",r).toString()].join("\n");t.setDefaultAppearance(o)},Yc=function(t,e){var n,i,o,s=Xc(e),l=Xc(t.acroField),h=e.getRectangle(),u=e.getAppearanceCharacteristics(),c=e.getBorderStyle(),d=null!==(n=null==c?void 0:c.getWidth())&&void 0!==n?n:0,f=qh(null==u?void 0:u.getRotation()),p=Lh(h,f),g=p.width,v=p.height,y=vc(r(r({},h),{rotation:f})),m=Uu(0,0,0),b=null!==(i=Hu(null==u?void 0:u.getBorderColor()))&&void 0!==i?i:m,w=Hu(null==u?void 0:u.getBackgroundColor()),x=Hu(null==u?void 0:u.getBackgroundColor(),.8),k=null!==(o=null!=s?s:l)&&void 0!==o?o:m;Zc(s?e:t.acroField,k);var F={x:0+d/2,y:0+d/2,width:g-d,height:v-d,thickness:1.5,borderWidth:d,borderColor:b,markColor:k};return{normal:{on:a(y,yc(r(r({},F),{color:w,filled:!0}))),off:a(y,yc(r(r({},F),{color:w,filled:!1})))},down:{on:a(y,yc(r(r({},F),{color:x,filled:!0}))),off:a(y,yc(r(r({},F),{color:x,filled:!1})))}}},Jc=function(t,e){var n,i,o,s=Xc(e),l=Xc(t.acroField),h=e.getRectangle(),u=e.getAppearanceCharacteristics(),c=e.getBorderStyle(),d=null!==(n=null==c?void 0:c.getWidth())&&void 0!==n?n:0,f=qh(null==u?void 0:u.getRotation()),p=Lh(h,f),g=p.width,v=p.height,y=vc(r(r({},h),{rotation:f})),m=Uu(0,0,0),b=null!==(i=Hu(null==u?void 0:u.getBorderColor()))&&void 0!==i?i:m,w=Hu(null==u?void 0:u.getBackgroundColor()),x=Hu(null==u?void 0:u.getBackgroundColor(),.8),k=null!==(o=null!=s?s:l)&&void 0!==o?o:m;Zc(s?e:t.acroField,k);var F={x:g/2,y:v/2,width:g-d,height:v-d,borderWidth:d,borderColor:b,dotColor:k};return{normal:{on:a(y,mc(r(r({},F),{color:w,filled:!0}))),off:a(y,mc(r(r({},F),{color:w,filled:!1})))},down:{on:a(y,mc(r(r({},F),{color:x,filled:!0}))),off:a(y,mc(r(r({},F),{color:x,filled:!1})))}}},Qc=function(e,n,i){var o,s,l,h,u,c=Xc(n),d=Xc(e.acroField),f=Hc(n),p=Hc(e.acroField),g=n.getRectangle(),v=n.getAppearanceCharacteristics(),y=n.getBorderStyle(),m=null==v?void 0:v.getCaptions(),b=null!==(o=null==m?void 0:m.normal)&&void 0!==o?o:"",w=null!==(l=null!==(s=null==m?void 0:m.down)&&void 0!==s?s:b)&&void 0!==l?l:"",x=null!==(h=null==y?void 0:y.getWidth())&&void 0!==h?h:0,k=qh(null==v?void 0:v.getRotation()),F=Lh(g,k),S=F.width,C=F.height,A=vc(r(r({},g),{rotation:k})),T=Uu(0,0,0),P=Hu(null==v?void 0:v.getBorderColor()),z=Hu(null==v?void 0:v.getBackgroundColor()),R=Hu(null==v?void 0:v.getBackgroundColor(),.8),O={x:x,y:x,width:S-2*x,height:C-2*x},D=Lc(b,{alignment:t.TextAlignment.Center,fontSize:null!=f?f:p,font:i,bounds:O}),B=Lc(w,{alignment:t.TextAlignment.Center,fontSize:null!=f?f:p,font:i,bounds:O}),N=Math.min(D.fontSize,B.fontSize),E=null!==(u=null!=c?c:d)&&void 0!==u?u:T;Zc(c||void 0!==f?n:e.acroField,E,i,N);var j={x:0+x/2,y:0+x/2,width:S-x,height:C-x,borderWidth:x,borderColor:P,textColor:E,font:i.name,fontSize:N};return{normal:a(A,bc(r(r({},j),{color:z,textLines:[D.line]}))),down:a(A,bc(r(r({},j),{color:R,textLines:[B.line]})))}},$c=function(t,e,n){var i,o,s,l,h,u,c=Xc(e),d=Xc(t.acroField),f=Hc(e),p=Hc(t.acroField),g=e.getRectangle(),v=e.getAppearanceCharacteristics(),y=e.getBorderStyle(),m=null!==(i=t.getText())&&void 0!==i?i:"",b=null!==(o=null==y?void 0:y.getWidth())&&void 0!==o?o:0,w=qh(null==v?void 0:v.getRotation()),x=Lh(g,w),k=x.width,F=x.height,S=vc(r(r({},g),{rotation:w})),C=Uu(0,0,0),A=Hu(null==v?void 0:v.getBorderColor()),T=Hu(null==v?void 0:v.getBackgroundColor()),P=t.isCombed()?0:1,z={x:b+P,y:b+P,width:k-2*(b+P),height:F-2*(b+P)};if(t.isMultiline())h=(R=Wc(m,{alignment:t.getAlignment(),fontSize:null!=f?f:p,font:n,bounds:z})).lines,u=R.fontSize;else if(t.isCombed()){h=(R=qc(m,{fontSize:null!=f?f:p,font:n,bounds:z,cellCount:null!==(s=t.getMaxLength())&&void 0!==s?s:0})).cells,u=R.fontSize}else{var R;h=[(R=Lc(m,{alignment:t.getAlignment(),fontSize:null!=f?f:p,font:n,bounds:z})).line],u=R.fontSize}var O=null!==(l=null!=c?c:d)&&void 0!==l?l:C;Zc(c||void 0!==f?e:t.acroField,O,n,u);var D={x:0+b/2,y:0+b/2,width:k-b,height:F-b,borderWidth:null!=b?b:0,borderColor:A,textColor:O,font:n.name,fontSize:u,color:T,textLines:h,padding:P};return a(S,xc(D))},td=function(e,n,i){var o,s,l,h=Xc(n),u=Xc(e.acroField),c=Hc(n),d=Hc(e.acroField),f=n.getRectangle(),p=n.getAppearanceCharacteristics(),g=n.getBorderStyle(),v=null!==(o=e.getSelected()[0])&&void 0!==o?o:"",y=null!==(s=null==g?void 0:g.getWidth())&&void 0!==s?s:0,m=qh(null==p?void 0:p.getRotation()),b=Lh(f,m),w=b.width,x=b.height,k=vc(r(r({},f),{rotation:m})),F=Uu(0,0,0),S=Hu(null==p?void 0:p.getBorderColor()),C=Hu(null==p?void 0:p.getBackgroundColor()),A={x:y+1,y:y+1,width:w-2*(y+1),height:x-2*(y+1)},T=Lc(v,{alignment:t.TextAlignment.Left,fontSize:null!=c?c:d,font:i,bounds:A}),P=T.line,z=T.fontSize,R=null!==(l=null!=h?h:u)&&void 0!==l?l:F;Zc(h||void 0!==c?n:e.acroField,R,i,z);var O={x:0+y/2,y:0+y/2,width:w-y,height:x-y,borderWidth:null!=y?y:0,borderColor:S,textColor:R,font:i.name,fontSize:z,color:C,textLines:[P],padding:1};return a(k,xc(O))},ed=function(e,n,i){var o,s,l=Xc(n),h=Xc(e.acroField),u=Hc(n),c=Hc(e.acroField),d=n.getRectangle(),f=n.getAppearanceCharacteristics(),p=n.getBorderStyle(),g=null!==(o=null==p?void 0:p.getWidth())&&void 0!==o?o:0,v=qh(null==f?void 0:f.getRotation()),y=Lh(d,v),m=y.width,b=y.height,w=vc(r(r({},d),{rotation:v})),x=Uu(0,0,0),k=Hu(null==f?void 0:f.getBorderColor()),F=Hu(null==f?void 0:f.getBackgroundColor()),S=e.getOptions(),C=e.getSelected();e.isSorted()&&S.sort();for(var A="",T=0,P=S.length;T<P;T++)A+=S[T],T<P-1&&(A+="\n");var z={x:g+1,y:g+1,width:m-2*(g+1),height:b-2*(g+1)},R=Wc(A,{alignment:t.TextAlignment.Left,fontSize:null!=u?u:c,font:i,bounds:z}),O=R.lines,D=R.fontSize,B=R.lineHeight,N=[];for(T=0,P=O.length;T<P;T++){var E=O[T];C.includes(E.text)&&N.push(T)}var j=Uu(.6,193/255,218/255),M=null!==(s=null!=l?l:h)&&void 0!==s?s:x;return Zc(l||void 0!==u?n:e.acroField,M,i,D),a(w,kc({x:0+g/2,y:0+g/2,width:m-g,height:b-g,borderWidth:null!=g?g:0,borderColor:k,textColor:M,font:i.name,fontSize:D,color:F,textLines:O,lineHeight:B,selectedColor:j,selectedLines:N,padding:1}))},nd=function(){function t(t,e,n){this.alreadyEmbedded=!1,On(t,"ref",[[Ro,"PDFRef"]]),On(e,"doc",[[Sd,"PDFDocument"]]),On(n,"embedder",[[Tl,"PDFPageEmbedder"]]),this.ref=t,this.doc=e,this.width=n.width,this.height=n.height,this.embedder=n}return t.prototype.scale=function(t){return On(t,"factor",["number"]),{width:this.width*t,height:this.height*t}},t.prototype.size=function(){return this.scale(1)},t.prototype.embed=function(){return i(this,void 0,void 0,(function(){return o(this,(function(t){switch(t.label){case 0:return this.alreadyEmbedded?[3,2]:[4,this.embedder.embedIntoContext(this.doc.context,this.ref)];case 1:t.sent(),this.alreadyEmbedded=!0,t.label=2;case 2:return[2]}}))}))},t.of=function(e,n,r){return new t(e,n,r)},t}(),rd=function(){function t(t,e,n){this.modified=!0,On(t,"ref",[[Ro,"PDFRef"]]),On(e,"doc",[[Sd,"PDFDocument"]]),On(n,"embedder",[[ra,"CustomFontEmbedder"],[Jo,"StandardFontEmbedder"]]),this.ref=t,this.doc=e,this.name=n.fontName,this.embedder=n}return t.prototype.encodeText=function(t){return On(t,"text",["string"]),this.modified=!0,this.embedder.encodeText(t)},t.prototype.widthOfTextAtSize=function(t,e){return On(t,"text",["string"]),On(e,"size",["number"]),this.embedder.widthOfTextAtSize(t,e)},t.prototype.heightAtSize=function(t,e){var n;return On(t,"size",["number"]),Dn(null==e?void 0:e.descender,"options.descender",["boolean"]),this.embedder.heightOfFontAtSize(t,{descender:null===(n=null==e?void 0:e.descender)||void 0===n||n})},t.prototype.sizeAtHeight=function(t){return On(t,"height",["number"]),this.embedder.sizeOfFontAtHeight(t)},t.prototype.getCharacterSet=function(){return this.embedder instanceof Jo?this.embedder.encoding.supportedCodePoints:this.embedder.font.characterSet},t.prototype.embed=function(){return i(this,void 0,void 0,(function(){return o(this,(function(t){switch(t.label){case 0:return this.modified?[4,this.embedder.embedIntoContext(this.doc.context,this.ref)]:[3,2];case 1:t.sent(),this.modified=!1,t.label=2;case 2:return[2]}}))}))},t.of=function(e,n,r){return new t(e,n,r)},t}(),id=function(){function t(t,e,n){On(t,"ref",[[Ro,"PDFRef"]]),On(e,"doc",[[Sd,"PDFDocument"]]),On(n,"embedder",[[ha,"JpegEmbedder"],[ul,"PngEmbedder"]]),this.ref=t,this.doc=e,this.width=n.width,this.height=n.height,this.embedder=n}return t.prototype.scale=function(t){return On(t,"factor",["number"]),{width:this.width*t,height:this.height*t}},t.prototype.scaleToFit=function(t,e){On(t,"width",["number"]),On(e,"height",["number"]);var n=t/this.width,r=e/this.height,i=Math.min(n,r);return this.scale(i)},t.prototype.size=function(){return this.scale(1)},t.prototype.embed=function(){return i(this,void 0,void 0,(function(){var t,e,n;return o(this,(function(r){switch(r.label){case 0:return this.embedder?(this.embedTask||(e=(t=this).doc,n=t.ref,this.embedTask=this.embedder.embedIntoContext(e.context,n)),[4,this.embedTask]):[2];case 1:return r.sent(),this.embedder=void 0,[2]}}))}))},t.of=function(e,n,r){return new t(e,n,r)},t}();(Mc=t.ImageAlignment||(t.ImageAlignment={}))[Mc.Left=0]="Left",Mc[Mc.Center=1]="Center",Mc[Mc.Right=2]="Right";var od,ad=function(t){Dn(null==t?void 0:t.x,"options.x",["number"]),Dn(null==t?void 0:t.y,"options.y",["number"]),Dn(null==t?void 0:t.width,"options.width",["number"]),Dn(null==t?void 0:t.height,"options.height",["number"]),Dn(null==t?void 0:t.textColor,"options.textColor",[[Object,"Color"]]),Dn(null==t?void 0:t.backgroundColor,"options.backgroundColor",[[Object,"Color"]]),Dn(null==t?void 0:t.borderColor,"options.borderColor",[[Object,"Color"]]),Dn(null==t?void 0:t.borderWidth,"options.borderWidth",["number"]),Dn(null==t?void 0:t.rotate,"options.rotate",[[Object,"Rotation"]])},sd=function(){function e(t,e,n){On(t,"acroField",[[Vl,"PDFAcroTerminal"]]),On(e,"ref",[[Ro,"PDFRef"]]),On(n,"doc",[[Sd,"PDFDocument"]]),this.acroField=t,this.ref=e,this.doc=n}return e.prototype.getName=function(){var t;return null!==(t=this.acroField.getFullyQualifiedName())&&void 0!==t?t:""},e.prototype.isReadOnly=function(){return this.acroField.hasFlag(t.AcroFieldFlags.ReadOnly)},e.prototype.enableReadOnly=function(){this.acroField.setFlagTo(t.AcroFieldFlags.ReadOnly,!0)},e.prototype.disableReadOnly=function(){this.acroField.setFlagTo(t.AcroFieldFlags.ReadOnly,!1)},e.prototype.isRequired=function(){return this.acroField.hasFlag(t.AcroFieldFlags.Required)},e.prototype.enableRequired=function(){this.acroField.setFlagTo(t.AcroFieldFlags.Required,!0)},e.prototype.disableRequired=function(){this.acroField.setFlagTo(t.AcroFieldFlags.Required,!1)},e.prototype.isExported=function(){return!this.acroField.hasFlag(t.AcroFieldFlags.NoExport)},e.prototype.enableExporting=function(){this.acroField.setFlagTo(t.AcroFieldFlags.NoExport,!1)},e.prototype.disableExporting=function(){this.acroField.setFlagTo(t.AcroFieldFlags.NoExport,!0)},e.prototype.needsAppearancesUpdate=function(){throw new Kn(this.constructor.name,"needsAppearancesUpdate")},e.prototype.defaultUpdateAppearances=function(t){throw new Kn(this.constructor.name,"defaultUpdateAppearances")},e.prototype.markAsDirty=function(){this.doc.getForm().markFieldAsDirty(this.ref)},e.prototype.markAsClean=function(){this.doc.getForm().markFieldAsClean(this.ref)},e.prototype.isDirty=function(){return this.doc.getForm().fieldIsDirty(this.ref)},e.prototype.createWidget=function(e){var n,r=e.textColor,i=e.backgroundColor,o=e.borderColor,a=e.borderWidth,s=Wh(e.rotate),l=e.caption,h=e.x,u=e.y,c=e.width+a,d=e.height+a,f=Boolean(e.hidden),p=e.page;jn(s,"degreesAngle",90);var g=Ul.create(this.doc.context,this.ref),v=Kh({x:h,y:u,width:c,height:d},a,s);g.setRectangle(v),p&&g.setP(p);var y=g.getOrCreateAppearanceCharacteristics();i&&y.setBackgroundColor(_u(i)),y.setRotation(s),l&&y.setCaptions({normal:l}),o&&y.setBorderColor(_u(o));var m=g.getOrCreateBorderStyle();if(void 0!==a&&m.setWidth(a),g.setFlagTo(t.AnnotationFlags.Print,!0),g.setFlagTo(t.AnnotationFlags.Hidden,f),g.setFlagTo(t.AnnotationFlags.Invisible,!1),r){var b=(null!==(n=this.acroField.getDefaultAppearance())&&void 0!==n?n:"")+"\n"+Ku(r).toString();this.acroField.setDefaultAppearance(b)}return g},e.prototype.updateWidgetAppearanceWithFont=function(t,e,n){var r=n.normal,i=n.rollover,o=n.down;this.updateWidgetAppearances(t,{normal:this.createAppearanceStream(t,r,e),rollover:i&&this.createAppearanceStream(t,i,e),down:o&&this.createAppearanceStream(t,o,e)})},e.prototype.updateOnOffWidgetAppearance=function(t,e,n){var r=n.normal,i=n.rollover,o=n.down;this.updateWidgetAppearances(t,{normal:this.createAppearanceDict(t,r,e),rollover:i&&this.createAppearanceDict(t,i,e),down:o&&this.createAppearanceDict(t,o,e)})},e.prototype.updateWidgetAppearances=function(t,e){var n=e.normal,r=e.rollover,i=e.down;t.setNormalAppearance(n),r?t.setRolloverAppearance(r):t.removeRolloverAppearance(),i?t.setDownAppearance(i):t.removeDownAppearance()},e.prototype.createAppearanceStream=function(t,e,n){var r,i=this.acroField.dict.context,o=t.getRectangle(),a=o.width,s=o.height,l=n&&{Font:(r={},r[n.name]=n.ref,r)},h=i.formXObject(e,{Resources:l,BBox:i.obj([0,0,a,s]),Matrix:i.obj([1,0,0,1,0,0])});return i.register(h)},e.prototype.createImageAppearanceStream=function(e,n,i){var o,s,l=this.acroField.dict.context,h=e.getRectangle(),u=e.getAppearanceCharacteristics(),c=e.getBorderStyle(),d=null!==(s=null==c?void 0:c.getWidth())&&void 0!==s?s:0,f=qh(null==u?void 0:u.getRotation()),p=vc(r(r({},h),{rotation:f})),g=Lh(h,f),v=n.scaleToFit(g.width-2*d,g.height-2*d),y={x:d,y:d,width:v.width,height:v.height,rotate:Eh(0),xSkew:Eh(0),ySkew:Eh(0)};i===t.ImageAlignment.Center?(y.x+=(g.width-2*d)/2-v.width/2,y.y+=(g.height-2*d)/2-v.height/2):i===t.ImageAlignment.Right&&(y.x=g.width-d-v.width,y.y=g.height-d-v.height);var m=this.doc.context.addRandomSuffix("Image",10),b=a(p,sc(m,y)),w={XObject:(o={},o[m]=n.ref,o)},x=l.formXObject(b,{Resources:w,BBox:l.obj([0,0,h.width,h.height]),Matrix:l.obj([1,0,0,1,0,0])});return l.register(x)},e.prototype.createAppearanceDict=function(t,e,n){var r=this.acroField.dict.context,i=this.createAppearanceStream(t,e.on),o=this.createAppearanceStream(t,e.off),a=r.obj({});return a.set(n,i),a.set(Fo.of("Off"),o),a},e}(),ld=function(t){function e(e,n,r){var i=t.call(this,e,n,r)||this;return On(e,"acroCheckBox",[[ql,"PDFAcroCheckBox"]]),i.acroField=e,i}return n(e,t),e.prototype.check=function(){var t,e=null!==(t=this.acroField.getOnValue())&&void 0!==t?t:Fo.of("Yes");this.markAsDirty(),this.acroField.setValue(e)},e.prototype.uncheck=function(){this.markAsDirty(),this.acroField.setValue(Fo.of("Off"))},e.prototype.isChecked=function(){var t=this.acroField.getOnValue();return!!t&&t===this.acroField.getValue()},e.prototype.addToPage=function(t,e){var n,r,i,o,a,s;On(t,"page",[[Ad,"PDFPage"]]),ad(e),e||(e={}),"textColor"in e||(e.textColor=Uu(0,0,0)),"backgroundColor"in e||(e.backgroundColor=Uu(1,1,1)),"borderColor"in e||(e.borderColor=Uu(0,0,0)),"borderWidth"in e||(e.borderWidth=1);var l=this.createWidget({x:null!==(n=e.x)&&void 0!==n?n:0,y:null!==(r=e.y)&&void 0!==r?r:0,width:null!==(i=e.width)&&void 0!==i?i:50,height:null!==(o=e.height)&&void 0!==o?o:50,textColor:e.textColor,backgroundColor:e.backgroundColor,borderColor:e.borderColor,borderWidth:null!==(a=e.borderWidth)&&void 0!==a?a:0,rotate:null!==(s=e.rotate)&&void 0!==s?s:Eh(0),hidden:e.hidden,page:t.ref}),h=this.doc.context.register(l.dict);this.acroField.addWidget(h),l.setAppearanceState(Fo.of("Off")),this.updateWidgetAppearance(l,Fo.of("Yes")),t.node.addAnnot(h)},e.prototype.needsAppearancesUpdate=function(){for(var t,e=this.acroField.getWidgets(),n=0,r=e.length;n<r;n++){var i=e[n],o=i.getAppearanceState(),a=null===(t=i.getAppearances())||void 0===t?void 0:t.normal;if(!(a instanceof Co))return!0;if(o&&!a.has(o))return!0}return!1},e.prototype.defaultUpdateAppearances=function(){this.updateAppearances()},e.prototype.updateAppearances=function(t){var e;Dn(t,"provider",[Function]);for(var n=this.acroField.getWidgets(),r=0,i=n.length;r<i;r++){var o=n[r],a=null!==(e=o.getOnValue())&&void 0!==e?e:Fo.of("Yes");a&&this.updateWidgetAppearance(o,a,t)}this.markAsClean()},e.prototype.updateWidgetAppearance=function(t,e,n){var r=Kc((null!=n?n:Yc)(this,t));this.updateOnOffWidgetAppearance(t,e,r)},e.of=function(t,n,r){return new e(t,n,r)},e}(sd),hd=function(e){function r(t,n,r){var i=e.call(this,t,n,r)||this;return On(t,"acroComboBox",[[Gl,"PDFAcroComboBox"]]),i.acroField=t,i}return n(r,e),r.prototype.getOptions=function(){for(var t=this.acroField.getOptions(),e=new Array(t.length),n=0,r=e.length;n<r;n++){var i=t[n],o=i.display,a=i.value;e[n]=(null!=o?o:a).decodeText()}return e},r.prototype.getSelected=function(){for(var t=this.acroField.getValues(),e=new Array(t.length),n=0,r=t.length;n<r;n++)e[n]=t[n].decodeText();return e},r.prototype.setOptions=function(t){On(t,"options",[Array]);for(var e=new Array(t.length),n=0,r=t.length;n<r;n++)e[n]={value:Yo.fromText(t[n])};this.acroField.setOptions(e)},r.prototype.addOptions=function(t){On(t,"options",["string",Array]);for(var e=Array.isArray(t)?t:[t],n=this.acroField.getOptions(),r=new Array(e.length),i=0,o=e.length;i<o;i++)r[i]={value:Yo.fromText(e[i])};this.acroField.setOptions(n.concat(r))},r.prototype.select=function(t,e){void 0===e&&(e=!1),On(t,"options",["string",Array]),On(e,"merge",["boolean"]);var n=Array.isArray(t)?t:[t],r=this.getOptions();n.find((function(t){return!r.includes(t)}))&&this.enableEditing(),this.markAsDirty(),(n.length>1||1===n.length&&e)&&this.enableMultiselect();for(var i=new Array(n.length),o=0,a=n.length;o<a;o++)i[o]=Yo.fromText(n[o]);if(e){var s=this.acroField.getValues();this.acroField.setValues(s.concat(i))}else this.acroField.setValues(i)},r.prototype.clear=function(){this.markAsDirty(),this.acroField.setValues([])},r.prototype.setFontSize=function(t){In(t,"fontSize"),this.acroField.setFontSize(t),this.markAsDirty()},r.prototype.isEditable=function(){return this.acroField.hasFlag(t.AcroChoiceFlags.Edit)},r.prototype.enableEditing=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.Edit,!0)},r.prototype.disableEditing=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.Edit,!1)},r.prototype.isSorted=function(){return this.acroField.hasFlag(t.AcroChoiceFlags.Sort)},r.prototype.enableSorting=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.Sort,!0)},r.prototype.disableSorting=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.Sort,!1)},r.prototype.isMultiselect=function(){return this.acroField.hasFlag(t.AcroChoiceFlags.MultiSelect)},r.prototype.enableMultiselect=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.MultiSelect,!0)},r.prototype.disableMultiselect=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.MultiSelect,!1)},r.prototype.isSpellChecked=function(){return!this.acroField.hasFlag(t.AcroChoiceFlags.DoNotSpellCheck)},r.prototype.enableSpellChecking=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.DoNotSpellCheck,!1)},r.prototype.disableSpellChecking=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.DoNotSpellCheck,!0)},r.prototype.isSelectOnClick=function(){return this.acroField.hasFlag(t.AcroChoiceFlags.CommitOnSelChange)},r.prototype.enableSelectOnClick=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.CommitOnSelChange,!0)},r.prototype.disableSelectOnClick=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.CommitOnSelChange,!1)},r.prototype.addToPage=function(t,e){var n,r,i,o,a,s,l;On(t,"page",[[Ad,"PDFPage"]]),ad(e),e||(e={}),"textColor"in e||(e.textColor=Uu(0,0,0)),"backgroundColor"in e||(e.backgroundColor=Uu(1,1,1)),"borderColor"in e||(e.borderColor=Uu(0,0,0)),"borderWidth"in e||(e.borderWidth=1);var h=this.createWidget({x:null!==(n=e.x)&&void 0!==n?n:0,y:null!==(r=e.y)&&void 0!==r?r:0,width:null!==(i=e.width)&&void 0!==i?i:200,height:null!==(o=e.height)&&void 0!==o?o:50,textColor:e.textColor,backgroundColor:e.backgroundColor,borderColor:e.borderColor,borderWidth:null!==(a=e.borderWidth)&&void 0!==a?a:0,rotate:null!==(s=e.rotate)&&void 0!==s?s:Eh(0),hidden:e.hidden,page:t.ref}),u=this.doc.context.register(h.dict);this.acroField.addWidget(u);var c=null!==(l=e.font)&&void 0!==l?l:this.doc.getForm().getDefaultFont();this.updateWidgetAppearance(h,c),t.node.addAnnot(u)},r.prototype.needsAppearancesUpdate=function(){var t;if(this.isDirty())return!0;for(var e=this.acroField.getWidgets(),n=0,r=e.length;n<r;n++){if(!((null===(t=e[n].getAppearances())||void 0===t?void 0:t.normal)instanceof Ao))return!0}return!1},r.prototype.defaultUpdateAppearances=function(t){On(t,"font",[[rd,"PDFFont"]]),this.updateAppearances(t)},r.prototype.updateAppearances=function(t,e){On(t,"font",[[rd,"PDFFont"]]),Dn(e,"provider",[Function]);for(var n=this.acroField.getWidgets(),r=0,i=n.length;r<i;r++){var o=n[r];this.updateWidgetAppearance(o,t,e)}this.markAsClean()},r.prototype.updateWidgetAppearance=function(t,e,n){var r=Kc((null!=n?n:td)(this,t,e));this.updateWidgetAppearanceWithFont(t,e,r)},r.of=function(t,e,n){return new r(t,e,n)},r}(sd),ud=function(e){function r(t,n,r){var i=e.call(this,t,n,r)||this;return On(t,"acroListBox",[[Jl,"PDFAcroListBox"]]),i.acroField=t,i}return n(r,e),r.prototype.getOptions=function(){for(var t=this.acroField.getOptions(),e=new Array(t.length),n=0,r=e.length;n<r;n++){var i=t[n],o=i.display,a=i.value;e[n]=(null!=o?o:a).decodeText()}return e},r.prototype.getSelected=function(){for(var t=this.acroField.getValues(),e=new Array(t.length),n=0,r=t.length;n<r;n++)e[n]=t[n].decodeText();return e},r.prototype.setOptions=function(t){On(t,"options",[Array]),this.markAsDirty();for(var e=new Array(t.length),n=0,r=t.length;n<r;n++)e[n]={value:Yo.fromText(t[n])};this.acroField.setOptions(e)},r.prototype.addOptions=function(t){On(t,"options",["string",Array]),this.markAsDirty();for(var e=Array.isArray(t)?t:[t],n=this.acroField.getOptions(),r=new Array(e.length),i=0,o=e.length;i<o;i++)r[i]={value:Yo.fromText(e[i])};this.acroField.setOptions(n.concat(r))},r.prototype.select=function(t,e){void 0===e&&(e=!1),On(t,"options",["string",Array]),On(e,"merge",["boolean"]);var n=Array.isArray(t)?t:[t],r=this.getOptions();Tn(n,"option",r),this.markAsDirty(),(n.length>1||1===n.length&&e)&&this.enableMultiselect();for(var i=new Array(n.length),o=0,a=n.length;o<a;o++)i[o]=Yo.fromText(n[o]);if(e){var s=this.acroField.getValues();this.acroField.setValues(s.concat(i))}else this.acroField.setValues(i)},r.prototype.clear=function(){this.markAsDirty(),this.acroField.setValues([])},r.prototype.setFontSize=function(t){In(t,"fontSize"),this.acroField.setFontSize(t),this.markAsDirty()},r.prototype.isSorted=function(){return this.acroField.hasFlag(t.AcroChoiceFlags.Sort)},r.prototype.enableSorting=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.Sort,!0)},r.prototype.disableSorting=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.Sort,!1)},r.prototype.isMultiselect=function(){return this.acroField.hasFlag(t.AcroChoiceFlags.MultiSelect)},r.prototype.enableMultiselect=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.MultiSelect,!0)},r.prototype.disableMultiselect=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.MultiSelect,!1)},r.prototype.isSelectOnClick=function(){return this.acroField.hasFlag(t.AcroChoiceFlags.CommitOnSelChange)},r.prototype.enableSelectOnClick=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.CommitOnSelChange,!0)},r.prototype.disableSelectOnClick=function(){this.acroField.setFlagTo(t.AcroChoiceFlags.CommitOnSelChange,!1)},r.prototype.addToPage=function(t,e){var n,r,i,o,a,s,l;On(t,"page",[[Ad,"PDFPage"]]),ad(e),e||(e={}),"textColor"in e||(e.textColor=Uu(0,0,0)),"backgroundColor"in e||(e.backgroundColor=Uu(1,1,1)),"borderColor"in e||(e.borderColor=Uu(0,0,0)),"borderWidth"in e||(e.borderWidth=1);var h=this.createWidget({x:null!==(n=e.x)&&void 0!==n?n:0,y:null!==(r=e.y)&&void 0!==r?r:0,width:null!==(i=e.width)&&void 0!==i?i:200,height:null!==(o=e.height)&&void 0!==o?o:100,textColor:e.textColor,backgroundColor:e.backgroundColor,borderColor:e.borderColor,borderWidth:null!==(a=e.borderWidth)&&void 0!==a?a:0,rotate:null!==(s=e.rotate)&&void 0!==s?s:Eh(0),hidden:e.hidden,page:t.ref}),u=this.doc.context.register(h.dict);this.acroField.addWidget(u);var c=null!==(l=e.font)&&void 0!==l?l:this.doc.getForm().getDefaultFont();this.updateWidgetAppearance(h,c),t.node.addAnnot(u)},r.prototype.needsAppearancesUpdate=function(){var t;if(this.isDirty())return!0;for(var e=this.acroField.getWidgets(),n=0,r=e.length;n<r;n++){if(!((null===(t=e[n].getAppearances())||void 0===t?void 0:t.normal)instanceof Ao))return!0}return!1},r.prototype.defaultUpdateAppearances=function(t){On(t,"font",[[rd,"PDFFont"]]),this.updateAppearances(t)},r.prototype.updateAppearances=function(t,e){On(t,"font",[[rd,"PDFFont"]]),Dn(e,"provider",[Function]);for(var n=this.acroField.getWidgets(),r=0,i=n.length;r<i;r++){var o=n[r];this.updateWidgetAppearance(o,t,e)}this.markAsClean()},r.prototype.updateWidgetAppearance=function(t,e,n){var r=Kc((null!=n?n:ed)(this,t,e));this.updateWidgetAppearanceWithFont(t,e,r)},r.of=function(t,e,n){return new r(t,e,n)},r}(sd),cd=function(e){function r(t,n,r){var i=e.call(this,t,n,r)||this;return On(t,"acroRadioButton",[[Yl,"PDFAcroRadioButton"]]),i.acroField=t,i}return n(r,e),r.prototype.getOptions=function(){var t=this.acroField.getExportValues();if(t){for(var e=new Array(t.length),n=0,r=t.length;n<r;n++)e[n]=t[n].decodeText();return e}var i=this.acroField.getOnValues(),o=new Array(i.length);for(n=0,r=o.length;n<r;n++)o[n]=i[n].decodeText();return o},r.prototype.getSelected=function(){var t=this.acroField.getValue();if(t!==Fo.of("Off")){var e=this.acroField.getExportValues();if(e)for(var n=this.acroField.getOnValues(),r=0,i=n.length;r<i;r++)if(n[r]===t)return e[r].decodeText();return t.decodeText()}},r.prototype.select=function(t){On(t,"option",["string"]);var e=this.getOptions();Cn(t,"option",e),this.markAsDirty();var n=this.acroField.getOnValues(),r=this.acroField.getExportValues();if(r)for(var i=0,o=r.length;i<o;i++)r[i].decodeText()===t&&this.acroField.setValue(n[i]);else for(i=0,o=n.length;i<o;i++){var a=n[i];a.decodeText()===t&&this.acroField.setValue(a)}},r.prototype.clear=function(){this.markAsDirty(),this.acroField.setValue(Fo.of("Off"))},r.prototype.isOffToggleable=function(){return!this.acroField.hasFlag(t.AcroButtonFlags.NoToggleToOff)},r.prototype.enableOffToggling=function(){this.acroField.setFlagTo(t.AcroButtonFlags.NoToggleToOff,!1)},r.prototype.disableOffToggling=function(){this.acroField.setFlagTo(t.AcroButtonFlags.NoToggleToOff,!0)},r.prototype.isMutuallyExclusive=function(){return!this.acroField.hasFlag(t.AcroButtonFlags.RadiosInUnison)},r.prototype.enableMutualExclusion=function(){this.acroField.setFlagTo(t.AcroButtonFlags.RadiosInUnison,!1)},r.prototype.disableMutualExclusion=function(){this.acroField.setFlagTo(t.AcroButtonFlags.RadiosInUnison,!0)},r.prototype.addOptionToPage=function(t,e,n){var r,i,o,a,s,l,h,u,c;On(t,"option",["string"]),On(e,"page",[[Ad,"PDFPage"]]),ad(n);var d=this.createWidget({x:null!==(r=null==n?void 0:n.x)&&void 0!==r?r:0,y:null!==(i=null==n?void 0:n.y)&&void 0!==i?i:0,width:null!==(o=null==n?void 0:n.width)&&void 0!==o?o:50,height:null!==(a=null==n?void 0:n.height)&&void 0!==a?a:50,textColor:null!==(s=null==n?void 0:n.textColor)&&void 0!==s?s:Uu(0,0,0),backgroundColor:null!==(l=null==n?void 0:n.backgroundColor)&&void 0!==l?l:Uu(1,1,1),borderColor:null!==(h=null==n?void 0:n.borderColor)&&void 0!==h?h:Uu(0,0,0),borderWidth:null!==(u=null==n?void 0:n.borderWidth)&&void 0!==u?u:1,rotate:null!==(c=null==n?void 0:n.rotate)&&void 0!==c?c:Eh(0),hidden:null==n?void 0:n.hidden,page:e.ref}),f=this.doc.context.register(d.dict),p=this.acroField.addWidgetWithOpt(f,Yo.fromText(t),!this.isMutuallyExclusive());d.setAppearanceState(Fo.of("Off")),this.updateWidgetAppearance(d,p),e.node.addAnnot(f)},r.prototype.needsAppearancesUpdate=function(){for(var t,e=this.acroField.getWidgets(),n=0,r=e.length;n<r;n++){var i=e[n],o=i.getAppearanceState(),a=null===(t=i.getAppearances())||void 0===t?void 0:t.normal;if(!(a instanceof Co))return!0;if(o&&!a.has(o))return!0}return!1},r.prototype.defaultUpdateAppearances=function(){this.updateAppearances()},r.prototype.updateAppearances=function(t){Dn(t,"provider",[Function]);for(var e=this.acroField.getWidgets(),n=0,r=e.length;n<r;n++){var i=e[n],o=i.getOnValue();o&&this.updateWidgetAppearance(i,o,t)}},r.prototype.updateWidgetAppearance=function(t,e,n){var r=Kc((null!=n?n:Jc)(this,t));this.updateOnOffWidgetAppearance(t,e,r)},r.of=function(t,e,n){return new r(t,e,n)},r}(sd),dd=function(t){function e(e,n,r){var i=t.call(this,e,n,r)||this;return On(e,"acroSignature",[[_l,"PDFAcroSignature"]]),i.acroField=e,i}return n(e,t),e.prototype.needsAppearancesUpdate=function(){return!1},e.of=function(t,n,r){return new e(t,n,r)},e}(sd),fd=function(e){function r(t,n,r){var i=e.call(this,t,n,r)||this;return On(t,"acroText",[[Xl,"PDFAcroText"]]),i.acroField=t,i}return n(r,e),r.prototype.getText=function(){var t=this.acroField.getValue();if(!t&&this.isRichFormatted())throw new Bc(this.getName());return null==t?void 0:t.decodeText()},r.prototype.setText=function(t){Dn(t,"text",["string"]);var e=this.getMaxLength();if(void 0!==e&&t&&t.length>e)throw new Ec(t.length,e,this.getName());this.markAsDirty(),this.disableRichFormatting(),t?this.acroField.setValue(Yo.fromText(t)):this.acroField.removeValue()},r.prototype.getAlignment=function(){var e=this.acroField.getQuadding();return 0===e?t.TextAlignment.Left:1===e?t.TextAlignment.Center:2===e?t.TextAlignment.Right:t.TextAlignment.Left},r.prototype.setAlignment=function(e){Cn(e,"alignment",t.TextAlignment),this.markAsDirty(),this.acroField.setQuadding(e)},r.prototype.getMaxLength=function(){return this.acroField.getMaxLength()},r.prototype.setMaxLength=function(t){if(En(t,"maxLength",0,Number.MAX_SAFE_INTEGER),this.markAsDirty(),void 0===t)this.acroField.removeMaxLength();else{var e=this.getText();if(e&&e.length>t)throw new jc(e.length,t,this.getName());this.acroField.setMaxLength(t)}},r.prototype.removeMaxLength=function(){this.markAsDirty(),this.acroField.removeMaxLength()},r.prototype.setImage=function(e){for(var n=this.getAlignment(),r=n===t.TextAlignment.Center?t.ImageAlignment.Center:n===t.TextAlignment.Right?t.ImageAlignment.Right:t.ImageAlignment.Left,i=this.acroField.getWidgets(),o=0,a=i.length;o<a;o++){var s=i[o],l=this.createImageAppearanceStream(s,e,r);this.updateWidgetAppearances(s,{normal:l})}this.markAsClean()},r.prototype.setFontSize=function(t){In(t,"fontSize"),this.acroField.setFontSize(t),this.markAsDirty()},r.prototype.isMultiline=function(){return this.acroField.hasFlag(t.AcroTextFlags.Multiline)},r.prototype.enableMultiline=function(){this.markAsDirty(),this.acroField.setFlagTo(t.AcroTextFlags.Multiline,!0)},r.prototype.disableMultiline=function(){this.markAsDirty(),this.acroField.setFlagTo(t.AcroTextFlags.Multiline,!1)},r.prototype.isPassword=function(){return this.acroField.hasFlag(t.AcroTextFlags.Password)},r.prototype.enablePassword=function(){this.acroField.setFlagTo(t.AcroTextFlags.Password,!0)},r.prototype.disablePassword=function(){this.acroField.setFlagTo(t.AcroTextFlags.Password,!1)},r.prototype.isFileSelector=function(){return this.acroField.hasFlag(t.AcroTextFlags.FileSelect)},r.prototype.enableFileSelection=function(){this.acroField.setFlagTo(t.AcroTextFlags.FileSelect,!0)},r.prototype.disableFileSelection=function(){this.acroField.setFlagTo(t.AcroTextFlags.FileSelect,!1)},r.prototype.isSpellChecked=function(){return!this.acroField.hasFlag(t.AcroTextFlags.DoNotSpellCheck)},r.prototype.enableSpellChecking=function(){this.acroField.setFlagTo(t.AcroTextFlags.DoNotSpellCheck,!1)},r.prototype.disableSpellChecking=function(){this.acroField.setFlagTo(t.AcroTextFlags.DoNotSpellCheck,!0)},r.prototype.isScrollable=function(){return!this.acroField.hasFlag(t.AcroTextFlags.DoNotScroll)},r.prototype.enableScrolling=function(){this.acroField.setFlagTo(t.AcroTextFlags.DoNotScroll,!1)},r.prototype.disableScrolling=function(){this.acroField.setFlagTo(t.AcroTextFlags.DoNotScroll,!0)},r.prototype.isCombed=function(){return this.acroField.hasFlag(t.AcroTextFlags.Comb)&&!this.isMultiline()&&!this.isPassword()&&!this.isFileSelector()&&void 0!==this.getMaxLength()},r.prototype.enableCombing=function(){if(void 0===this.getMaxLength()){console.warn("PDFTextFields must have a max length in order to be combed")}this.markAsDirty(),this.disableMultiline(),this.disablePassword(),this.disableFileSelection(),this.acroField.setFlagTo(t.AcroTextFlags.Comb,!0)},r.prototype.disableCombing=function(){this.markAsDirty(),this.acroField.setFlagTo(t.AcroTextFlags.Comb,!1)},r.prototype.isRichFormatted=function(){return this.acroField.hasFlag(t.AcroTextFlags.RichText)},r.prototype.enableRichFormatting=function(){this.acroField.setFlagTo(t.AcroTextFlags.RichText,!0)},r.prototype.disableRichFormatting=function(){this.acroField.setFlagTo(t.AcroTextFlags.RichText,!1)},r.prototype.addToPage=function(t,e){var n,r,i,o,a,s,l;On(t,"page",[[Ad,"PDFPage"]]),ad(e),e||(e={}),"textColor"in e||(e.textColor=Uu(0,0,0)),"backgroundColor"in e||(e.backgroundColor=Uu(1,1,1)),"borderColor"in e||(e.borderColor=Uu(0,0,0)),"borderWidth"in e||(e.borderWidth=1);var h=this.createWidget({x:null!==(n=e.x)&&void 0!==n?n:0,y:null!==(r=e.y)&&void 0!==r?r:0,width:null!==(i=e.width)&&void 0!==i?i:200,height:null!==(o=e.height)&&void 0!==o?o:50,textColor:e.textColor,backgroundColor:e.backgroundColor,borderColor:e.borderColor,borderWidth:null!==(a=e.borderWidth)&&void 0!==a?a:0,rotate:null!==(s=e.rotate)&&void 0!==s?s:Eh(0),hidden:e.hidden,page:t.ref}),u=this.doc.context.register(h.dict);this.acroField.addWidget(u);var c=null!==(l=e.font)&&void 0!==l?l:this.doc.getForm().getDefaultFont();this.updateWidgetAppearance(h,c),t.node.addAnnot(u)},r.prototype.needsAppearancesUpdate=function(){var t;if(this.isDirty())return!0;for(var e=this.acroField.getWidgets(),n=0,r=e.length;n<r;n++){if(!((null===(t=e[n].getAppearances())||void 0===t?void 0:t.normal)instanceof Ao))return!0}return!1},r.prototype.defaultUpdateAppearances=function(t){On(t,"font",[[rd,"PDFFont"]]),this.updateAppearances(t)},r.prototype.updateAppearances=function(t,e){On(t,"font",[[rd,"PDFFont"]]),Dn(e,"provider",[Function]);for(var n=this.acroField.getWidgets(),r=0,i=n.length;r<i;r++){var o=n[r];this.updateWidgetAppearance(o,t,e)}this.markAsClean()},r.prototype.updateWidgetAppearance=function(t,e,n){var r=Kc((null!=n?n:$c)(this,t,e));this.updateWidgetAppearanceWithFont(t,e,r)},r.of=function(t,e,n){return new r(t,e,n)},r}(sd);(od=t.StandardFonts||(t.StandardFonts={})).Courier="Courier",od.CourierBold="Courier-Bold",od.CourierOblique="Courier-Oblique",od.CourierBoldOblique="Courier-BoldOblique",od.Helvetica="Helvetica",od.HelveticaBold="Helvetica-Bold",od.HelveticaOblique="Helvetica-Oblique",od.HelveticaBoldOblique="Helvetica-BoldOblique",od.TimesRoman="Times-Roman",od.TimesRomanBold="Times-Bold",od.TimesRomanItalic="Times-Italic",od.TimesRomanBoldItalic="Times-BoldItalic",od.Symbol="Symbol",od.ZapfDingbats="ZapfDingbats";var pd,gd=function(){function e(e,n){var r=this;this.embedDefaultFont=function(){return r.doc.embedStandardFont(t.StandardFonts.Helvetica)},On(e,"acroForm",[[sh,"PDFAcroForm"]]),On(n,"doc",[[Sd,"PDFDocument"]]),this.acroForm=e,this.doc=n,this.dirtyFields=new Set,this.defaultFontCache=Ln.populatedBy(this.embedDefaultFont)}return e.prototype.hasXFA=function(){return this.acroForm.dict.has(Fo.of("XFA"))},e.prototype.deleteXFA=function(){this.acroForm.dict.delete(Fo.of("XFA"))},e.prototype.getFields=function(){for(var t=this.acroForm.getAllFields(),e=[],n=0,r=t.length;n<r;n++){var i=t[n],o=i[0],a=i[1],s=vd(o,a,this.doc);s&&e.push(s)}return e},e.prototype.getFieldMaybe=function(t){On(t,"name",["string"]);for(var e=this.getFields(),n=0,r=e.length;n<r;n++){var i=e[n];if(i.getName()===t)return i}},e.prototype.getField=function(t){On(t,"name",["string"]);var e=this.getFieldMaybe(t);if(e)return e;throw new Tc(t)},e.prototype.getButton=function(t){On(t,"name",["string"]);var e=this.getField(t);if(e instanceof Td)return e;throw new Pc(t,Td,e)},e.prototype.getCheckBox=function(t){On(t,"name",["string"]);var e=this.getField(t);if(e instanceof ld)return e;throw new Pc(t,ld,e)},e.prototype.getDropdown=function(t){On(t,"name",["string"]);var e=this.getField(t);if(e instanceof hd)return e;throw new Pc(t,hd,e)},e.prototype.getOptionList=function(t){On(t,"name",["string"]);var e=this.getField(t);if(e instanceof ud)return e;throw new Pc(t,ud,e)},e.prototype.getRadioGroup=function(t){On(t,"name",["string"]);var e=this.getField(t);if(e instanceof cd)return e;throw new Pc(t,cd,e)},e.prototype.getSignature=function(t){On(t,"name",["string"]);var e=this.getField(t);if(e instanceof dd)return e;throw new Pc(t,dd,e)},e.prototype.getTextField=function(t){On(t,"name",["string"]);var e=this.getField(t);if(e instanceof fd)return e;throw new Pc(t,fd,e)},e.prototype.createButton=function(t){On(t,"name",["string"]);var e=yd(t),n=this.findOrCreateNonTerminals(e.nonTerminal),r=Zl.create(this.doc.context);return r.setPartialName(e.terminal),md(n,[r,r.ref],e.terminal),Td.of(r,r.ref,this.doc)},e.prototype.createCheckBox=function(t){On(t,"name",["string"]);var e=yd(t),n=this.findOrCreateNonTerminals(e.nonTerminal),r=ql.create(this.doc.context);return r.setPartialName(e.terminal),md(n,[r,r.ref],e.terminal),ld.of(r,r.ref,this.doc)},e.prototype.createDropdown=function(t){On(t,"name",["string"]);var e=yd(t),n=this.findOrCreateNonTerminals(e.nonTerminal),r=Gl.create(this.doc.context);return r.setPartialName(e.terminal),md(n,[r,r.ref],e.terminal),hd.of(r,r.ref,this.doc)},e.prototype.createOptionList=function(t){On(t,"name",["string"]);var e=yd(t),n=this.findOrCreateNonTerminals(e.nonTerminal),r=Jl.create(this.doc.context);return r.setPartialName(e.terminal),md(n,[r,r.ref],e.terminal),ud.of(r,r.ref,this.doc)},e.prototype.createRadioGroup=function(t){On(t,"name",["string"]);var e=yd(t),n=this.findOrCreateNonTerminals(e.nonTerminal),r=Yl.create(this.doc.context);return r.setPartialName(e.terminal),md(n,[r,r.ref],e.terminal),cd.of(r,r.ref,this.doc)},e.prototype.createTextField=function(t){On(t,"name",["string"]);var e=yd(t),n=this.findOrCreateNonTerminals(e.nonTerminal),r=Xl.create(this.doc.context);return r.setPartialName(e.terminal),md(n,[r,r.ref],e.terminal),fd.of(r,r.ref,this.doc)},e.prototype.flatten=function(t){void 0===t&&(t={updateFieldAppearances:!0}),t.updateFieldAppearances&&this.updateFieldAppearances();for(var e=this.getFields(),n=0,i=e.length;n<i;n++){for(var o=e[n],s=o.acroField.getWidgets(),l=0,h=s.length;l<h;l++){var u=s[l],c=this.findWidgetPage(u),d=this.findWidgetAppearanceRef(o,u),f=c.node.newXObject("FlatWidget",d),p=u.getRectangle(),g=a([au(),Yh(p.x,p.y)],vc(r(r({},p),{rotation:0})),[Pu(f),su()]).filter(Boolean);c.pushOperators.apply(c,g)}this.removeField(o)}},e.prototype.removeField=function(t){for(var e=t.acroField.getWidgets(),n=new Set,r=0,i=e.length;r<i;r++){var o=e[r],a=this.findWidgetAppearanceRef(t,o),s=this.findWidgetPage(o);n.add(s),s.node.removeAnnot(a)}n.forEach((function(e){return e.node.removeAnnot(t.ref)})),this.acroForm.removeField(t.acroField);for(var l=t.acroField.normalizedEntries().Kids,h=l.size(),u=0;u<h;u++){var c=l.get(u);c instanceof Ro&&this.doc.context.delete(c)}this.doc.context.delete(t.ref)},e.prototype.updateFieldAppearances=function(t){Dn(t,"font",[[rd,"PDFFont"]]),t=null!=t?t:this.getDefaultFont();for(var e=this.getFields(),n=0,r=e.length;n<r;n++){var i=e[n];i.needsAppearancesUpdate()&&i.defaultUpdateAppearances(t)}},e.prototype.markFieldAsDirty=function(t){Dn(t,"fieldRef",[[Ro,"PDFRef"]]),this.dirtyFields.add(t)},e.prototype.markFieldAsClean=function(t){Dn(t,"fieldRef",[[Ro,"PDFRef"]]),this.dirtyFields.delete(t)},e.prototype.fieldIsDirty=function(t){return Dn(t,"fieldRef",[[Ro,"PDFRef"]]),this.dirtyFields.has(t)},e.prototype.getDefaultFont=function(){return this.defaultFontCache.access()},e.prototype.findWidgetPage=function(t){var e=t.P(),n=this.doc.getPages().find((function(t){return t.ref===e}));if(void 0===n){var r=this.doc.context.getObjectRef(t.dict);if(void 0===r)throw new Error("Could not find PDFRef for PDFObject");if(void 0===(n=this.doc.findPageForAnnotationRef(r)))throw new Error("Could not find page for PDFRef "+r)}return n},e.prototype.findWidgetAppearanceRef=function(t,e){var n,r=e.getNormalAppearance();if(r instanceof Co&&(t instanceof ld||t instanceof cd)){var i=t.acroField.getValue(),o=null!==(n=r.get(i))&&void 0!==n?n:r.get(Fo.of("Off"));o instanceof Ro&&(r=o)}if(!(r instanceof Ro)){var a=t.getName();throw new Error("Failed to extract appearance ref for: "+a)}return r},e.prototype.findOrCreateNonTerminals=function(t){for(var e=[this.acroForm],n=0,r=t.length;n<r;n++){var i=t[n];if(!i)throw new Oc(i);var o=e[0],a=e[1],s=this.findNonTerminal(i,o);if(s)e=s;else{var l=Hl.create(this.doc.context);l.setPartialName(i),l.setParent(a);var h=this.doc.context.register(l.dict);o.addField(h),e=[l,h]}}return e},e.prototype.findNonTerminal=function(t,e){for(var n=e instanceof sh?this.acroForm.getFields():Ql(e.Kids()),r=0,i=n.length;r<i;r++){var o=n[r],a=o[0],s=o[1];if(a.getPartialName()===t){if(a instanceof Hl)return[a,s];throw new Rc(t)}}},e.of=function(t,n){return new e(t,n)},e}(),vd=function(t,e,n){return t instanceof Zl?Td.of(t,e,n):t instanceof ql?ld.of(t,e,n):t instanceof Gl?hd.of(t,e,n):t instanceof Jl?ud.of(t,e,n):t instanceof Xl?fd.of(t,e,n):t instanceof Yl?cd.of(t,e,n):t instanceof _l?dd.of(t,e,n):void 0},yd=function(t){if(0===t.length)throw new Error("PDF field names must not be empty strings");for(var e=t.split("."),n=0,r=e.length;n<r;n++)if(""===e[n])throw new Error('Periods in PDF field names must be separated by at least one character: "'+t+'"');return 1===e.length?{nonTerminal:[],terminal:e[0]}:{nonTerminal:e.slice(0,e.length-1),terminal:e[e.length-1]}},md=function(t,e,n){for(var r=t[0],i=t[1],o=e[0],a=e[1],s=r.normalizedEntries(),l=(Ql("Kids"in s?s.Kids:s.Fields)),h=0,u=l.length;h<u;h++)if(l[h][0].getPartialName()===n)throw new Rc(n);r.addField(a),o.setParent(i)},bd={"4A0":[4767.87,6740.79],"2A0":[3370.39,4767.87],A0:[2383.94,3370.39],A1:[1683.78,2383.94],A2:[1190.55,1683.78],A3:[841.89,1190.55],A4:[595.28,841.89],A5:[419.53,595.28],A6:[297.64,419.53],A7:[209.76,297.64],A8:[147.4,209.76],A9:[104.88,147.4],A10:[73.7,104.88],B0:[2834.65,4008.19],B1:[2004.09,2834.65],B2:[1417.32,2004.09],B3:[1000.63,1417.32],B4:[708.66,1000.63],B5:[498.9,708.66],B6:[354.33,498.9],B7:[249.45,354.33],B8:[175.75,249.45],B9:[124.72,175.75],B10:[87.87,124.72],C0:[2599.37,3676.54],C1:[1836.85,2599.37],C2:[1298.27,1836.85],C3:[918.43,1298.27],C4:[649.13,918.43],C5:[459.21,649.13],C6:[323.15,459.21],C7:[229.61,323.15],C8:[161.57,229.61],C9:[113.39,161.57],C10:[79.37,113.39],RA0:[2437.8,3458.27],RA1:[1729.13,2437.8],RA2:[1218.9,1729.13],RA3:[864.57,1218.9],RA4:[609.45,864.57],SRA0:[2551.18,3628.35],SRA1:[1814.17,2551.18],SRA2:[1275.59,1814.17],SRA3:[907.09,1275.59],SRA4:[637.8,907.09],Executive:[521.86,756],Folio:[612,936],Legal:[612,1008],Letter:[612,792],Tabloid:[792,1224]};(pd=t.ParseSpeeds||(t.ParseSpeeds={}))[pd.Fastest=1/0]="Fastest",pd[pd.Fast=1500]="Fast",pd[pd.Medium=500]="Medium",pd[pd.Slow=100]="Slow";var wd,xd=function(){function t(t,e,n){this.alreadyEmbedded=!1,this.ref=t,this.doc=e,this.embedder=n}return t.prototype.embed=function(){return i(this,void 0,void 0,(function(){var t,e,n,r;return o(this,(function(i){switch(i.label){case 0:return this.alreadyEmbedded?[3,2]:[4,this.embedder.embedIntoContext(this.doc.context,this.ref)];case 1:t=i.sent(),this.doc.catalog.has(Fo.of("Names"))||this.doc.catalog.set(Fo.of("Names"),this.doc.context.obj({})),(e=this.doc.catalog.lookup(Fo.of("Names"),Co)).has(Fo.of("EmbeddedFiles"))||e.set(Fo.of("EmbeddedFiles"),this.doc.context.obj({})),(n=e.lookup(Fo.of("EmbeddedFiles"),Co)).has(Fo.of("Names"))||n.set(Fo.of("Names"),this.doc.context.obj([])),(r=n.lookup(Fo.of("Names"),fo)).push(Yo.fromText(this.embedder.fileName)),r.push(t),this.doc.catalog.has(Fo.of("AF"))||this.doc.catalog.set(Fo.of("AF"),this.doc.context.obj([])),this.doc.catalog.lookup(Fo.of("AF"),fo).push(t),this.alreadyEmbedded=!0,i.label=2;case 2:return[2]}}))}))},t.of=function(e,n,r){return new t(e,n,r)},t}(),kd=function(){function t(t,e,n){this.alreadyEmbedded=!1,this.ref=t,this.doc=e,this.embedder=n}return t.prototype.embed=function(){return i(this,void 0,void 0,(function(){var t,e,n,r,i,a,s;return o(this,(function(o){switch(o.label){case 0:return this.alreadyEmbedded?[3,2]:(t=this.doc,e=t.catalog,n=t.context,[4,this.embedder.embedIntoContext(this.doc.context,this.ref)]);case 1:r=o.sent(),e.has(Fo.of("Names"))||e.set(Fo.of("Names"),n.obj({})),(i=e.lookup(Fo.of("Names"),Co)).has(Fo.of("JavaScript"))||i.set(Fo.of("JavaScript"),n.obj({})),(a=i.lookup(Fo.of("JavaScript"),Co)).has(Fo.of("Names"))||a.set(Fo.of("Names"),n.obj([])),(s=a.lookup(Fo.of("Names"),fo)).push(Yo.fromText(this.embedder.scriptName)),s.push(r),this.alreadyEmbedded=!0,o.label=2;case 2:return[2]}}))}))},t.of=function(e,n,r){return new t(e,n,r)},t}(),Fd=function(){function t(t,e){this.script=t,this.scriptName=e}return t.for=function(e,n){return new t(e,n)},t.prototype.embedIntoContext=function(t,e){return i(this,void 0,void 0,(function(){var n;return o(this,(function(r){return n=t.obj({Type:"Action",S:"JavaScript",JS:Yo.fromText(this.script)}),e?(t.assign(e,n),[2,e]):[2,t.register(n)]}))}))},t}(),Sd=function(){function e(t,e,n){var r=this;if(this.defaultWordBreaks=[" "],this.computePages=function(){var t=[];return r.catalog.Pages().traverse((function(e,n){if(e instanceof Uo){var i=r.pageMap.get(e);i||(i=Ad.of(e,n,r),r.pageMap.set(e,i)),t.push(i)}})),t},this.getOrCreateForm=function(){var t=r.catalog.getOrCreateAcroForm();return gd.of(t,r)},On(t,"context",[[Io,"PDFContext"]]),On(e,"ignoreEncryption",["boolean"]),this.context=t,this.catalog=t.lookup(t.trailerInfo.Root),this.isEncrypted=!!t.lookup(t.trailerInfo.Encrypt),this.pageCache=Ln.populatedBy(this.computePages),this.pageMap=new Map,this.formCache=Ln.populatedBy(this.getOrCreateForm),this.fonts=[],this.images=[],this.embeddedPages=[],this.embeddedFiles=[],this.javaScripts=[],!e&&this.isEncrypted)throw new Fc;n&&this.updateInfoDict()}return e.load=function(n,r){return void 0===r&&(r={}),i(this,void 0,void 0,(function(){var i,a,s,l,h,u,c,d,f,p,g;return o(this,(function(o){switch(o.label){case 0:return i=r.ignoreEncryption,a=void 0!==i&&i,s=r.parseSpeed,l=void 0===s?t.ParseSpeeds.Slow:s,h=r.throwOnInvalidObject,u=void 0!==h&&h,c=r.updateMetadata,d=void 0===c||c,f=r.capNumbers,p=void 0!==f&&f,On(n,"pdf",["string",Uint8Array,ArrayBuffer]),On(a,"ignoreEncryption",["boolean"]),On(l,"parseSpeed",["number"]),On(u,"throwOnInvalidObject",["boolean"]),g=_(n),[4,Ph.forBytesWithOptions(g,l,u,p).parseDocument()];case 1:return[2,new e(o.sent(),a,d)]}}))}))},e.create=function(t){return void 0===t&&(t={}),i(this,void 0,void 0,(function(){var n,r,i,a,s,l;return o(this,(function(o){return n=t.updateMetadata,r=void 0===n||n,i=Io.create(),a=hh.withContext(i),s=i.register(a),l=lh.withContextAndPages(i,s),i.trailerInfo.Root=i.register(l),[2,new e(i,!1,r)]}))}))},e.prototype.registerFontkit=function(t){this.fontkit=t},e.prototype.getForm=function(){var t=this.formCache.access();return t.hasXFA()&&(console.warn("Removing XFA form data as pdf-lib does not support reading or writing XFA"),t.deleteXFA()),t},e.prototype.getTitle=function(){var t=this.getInfoDict().lookup(Fo.Title);if(t)return Cd(t),t.decodeText()},e.prototype.getAuthor=function(){var t=this.getInfoDict().lookup(Fo.Author);if(t)return Cd(t),t.decodeText()},e.prototype.getSubject=function(){var t=this.getInfoDict().lookup(Fo.Subject);if(t)return Cd(t),t.decodeText()},e.prototype.getKeywords=function(){var t=this.getInfoDict().lookup(Fo.Keywords);if(t)return Cd(t),t.decodeText()},e.prototype.getCreator=function(){var t=this.getInfoDict().lookup(Fo.Creator);if(t)return Cd(t),t.decodeText()},e.prototype.getProducer=function(){var t=this.getInfoDict().lookup(Fo.Producer);if(t)return Cd(t),t.decodeText()},e.prototype.getCreationDate=function(){var t=this.getInfoDict().lookup(Fo.CreationDate);if(t)return Cd(t),t.decodeDate()},e.prototype.getModificationDate=function(){var t=this.getInfoDict().lookup(Fo.ModDate);if(t)return Cd(t),t.decodeDate()},e.prototype.setTitle=function(t,e){On(t,"title",["string"]);var n=Fo.of("Title");(this.getInfoDict().set(n,Yo.fromText(t)),null==e?void 0:e.showInWindowTitleBar)&&this.catalog.getOrCreateViewerPreferences().setDisplayDocTitle(!0)},e.prototype.setAuthor=function(t){On(t,"author",["string"]);var e=Fo.of("Author");this.getInfoDict().set(e,Yo.fromText(t))},e.prototype.setSubject=function(t){On(t,"author",["string"]);var e=Fo.of("Subject");this.getInfoDict().set(e,Yo.fromText(t))},e.prototype.setKeywords=function(t){On(t,"keywords",[Array]);var e=Fo.of("Keywords");this.getInfoDict().set(e,Yo.fromText(t.join(" ")))},e.prototype.setCreator=function(t){On(t,"creator",["string"]);var e=Fo.of("Creator");this.getInfoDict().set(e,Yo.fromText(t))},e.prototype.setProducer=function(t){On(t,"creator",["string"]);var e=Fo.of("Producer");this.getInfoDict().set(e,Yo.fromText(t))},e.prototype.setLanguage=function(t){On(t,"language",["string"]);var e=Fo.of("Lang");this.catalog.set(e,na.of(t))},e.prototype.setCreationDate=function(t){On(t,"creationDate",[[Date,"Date"]]);var e=Fo.of("CreationDate");this.getInfoDict().set(e,na.fromDate(t))},e.prototype.setModificationDate=function(t){On(t,"modificationDate",[[Date,"Date"]]);var e=Fo.of("ModDate");this.getInfoDict().set(e,na.fromDate(t))},e.prototype.getPageCount=function(){return void 0===this.pageCount&&(this.pageCount=this.getPages().length),this.pageCount},e.prototype.getPages=function(){return this.pageCache.access()},e.prototype.getPage=function(t){var e=this.getPages();return Nn(t,"index",0,e.length-1),e[t]},e.prototype.getPageIndices=function(){return K(0,this.getPageCount())},e.prototype.removePage=function(t){var e=this.getPageCount();if(0===this.pageCount)throw new Ac;Nn(t,"index",0,e-1),this.catalog.removeLeafNode(t),this.pageCount=e-1},e.prototype.addPage=function(t){return On(t,"page",["undefined",[Ad,"PDFPage"],Array]),this.insertPage(this.getPageCount(),t)},e.prototype.insertPage=function(t,e){var n=this.getPageCount();if(Nn(t,"index",0,n),On(e,"page",["undefined",[Ad,"PDFPage"],Array]),!e||Array.isArray(e)){var r=Array.isArray(e)?e:bd.A4;(e=Ad.create(this)).setSize.apply(e,r)}else if(e.doc!==this)throw new Cc;var i=this.catalog.insertLeafNode(e.ref,t);return e.node.setParent(i),this.pageMap.set(e.node,e),this.pageCache.invalidate(),this.pageCount=n+1,e},e.prototype.copyPages=function(t,n){return i(this,void 0,void 0,(function(){var r,i,a,s,l,h,u,c;return o(this,(function(o){switch(o.label){case 0:return On(t,"srcDoc",[[e,"PDFDocument"]]),On(n,"indices",[Array]),[4,t.flush()];case 1:for(o.sent(),r=Vo.for(t.context,this.context),i=t.getPages(),a=new Array(n.length),s=0,l=n.length;s<l;s++)h=i[n[s]],u=r.copy(h.node),c=this.context.register(u),a[s]=Ad.of(u,c,this);return[2,a]}}))}))},e.prototype.copy=function(){return i(this,void 0,void 0,(function(){var t,n,r,i;return o(this,(function(o){switch(o.label){case 0:return[4,e.create()];case 1:return[4,(t=o.sent()).copyPages(this,this.getPageIndices())];case 2:for(n=o.sent(),r=0,i=n.length;r<i;r++)t.addPage(n[r]);return void 0!==this.getAuthor()&&t.setAuthor(this.getAuthor()),void 0!==this.getCreationDate()&&t.setCreationDate(this.getCreationDate()),void 0!==this.getCreator()&&t.setCreator(this.getCreator()),void 0!==this.getModificationDate()&&t.setModificationDate(this.getModificationDate()),void 0!==this.getProducer()&&t.setProducer(this.getProducer()),void 0!==this.getSubject()&&t.setSubject(this.getSubject()),void 0!==this.getTitle()&&t.setTitle(this.getTitle()),t.defaultWordBreaks=this.defaultWordBreaks,[2,t]}}))}))},e.prototype.addJavaScript=function(t,e){On(t,"name",["string"]),On(e,"script",["string"]);var n=Fd.for(e,t),r=this.context.nextRef(),i=kd.of(r,this,n);this.javaScripts.push(i)},e.prototype.attach=function(e,n,r){return void 0===r&&(r={}),i(this,void 0,void 0,(function(){var i,a,s,l;return o(this,(function(o){return On(e,"attachment",["string",Uint8Array,ArrayBuffer]),On(n,"name",["string"]),Dn(r.mimeType,"mimeType",["string"]),Dn(r.description,"description",["string"]),Dn(r.creationDate,"options.creationDate",[Date]),Dn(r.modificationDate,"options.modificationDate",[Date]),An(r.afRelationship,"options.afRelationship",t.AFRelationship),i=_(e),a=aa.for(i,n,r),s=this.context.nextRef(),l=xd.of(s,this,a),this.embeddedFiles.push(l),[2]}))}))},e.prototype.embedFont=function(t,e){return void 0===e&&(e={}),i(this,void 0,void 0,(function(){var n,r,i,a,s,l,h,u,c,d;return o(this,(function(o){switch(o.label){case 0:return n=e.subset,r=void 0!==n&&n,i=e.customName,a=e.features,On(t,"font",["string",Uint8Array,ArrayBuffer]),On(r,"subset",["boolean"]),bn(t)?(s=Jo.for(t,i),[3,7]):[3,1];case 1:return H(t)?(l=_(t),h=this.assertFontkit(),r?[4,ia.for(h,l,i,a)]:[3,3]):[3,6];case 2:return u=o.sent(),[3,5];case 3:return[4,ra.for(h,l,i,a)];case 4:u=o.sent(),o.label=5;case 5:return s=u,[3,7];case 6:throw new TypeError("`font` must be one of `StandardFonts | string | Uint8Array | ArrayBuffer`");case 7:return c=this.context.nextRef(),d=rd.of(c,this,s),this.fonts.push(d),[2,d]}}))}))},e.prototype.embedStandardFont=function(t,e){if(On(t,"font",["string"]),!bn(t))throw new TypeError("`font` must be one of type `StandardFonts`");var n=Jo.for(t,e),r=this.context.nextRef(),i=rd.of(r,this,n);return this.fonts.push(i),i},e.prototype.embedJpg=function(t){return i(this,void 0,void 0,(function(){var e,n,r,i;return o(this,(function(o){switch(o.label){case 0:return On(t,"jpg",["string",Uint8Array,ArrayBuffer]),e=_(t),[4,ha.for(e)];case 1:return n=o.sent(),r=this.context.nextRef(),i=id.of(r,this,n),this.images.push(i),[2,i]}}))}))},e.prototype.embedPng=function(t){return i(this,void 0,void 0,(function(){var e,n,r,i;return o(this,(function(o){switch(o.label){case 0:return On(t,"png",["string",Uint8Array,ArrayBuffer]),e=_(t),[4,ul.for(e)];case 1:return n=o.sent(),r=this.context.nextRef(),i=id.of(r,this,n),this.images.push(i),[2,i]}}))}))},e.prototype.embedPdf=function(t,n){return void 0===n&&(n=[0]),i(this,void 0,void 0,(function(){var r,i;return o(this,(function(o){switch(o.label){case 0:return On(t,"pdf",["string",Uint8Array,ArrayBuffer,[e,"PDFDocument"]]),On(n,"indices",[Array]),t instanceof e?(r=t,[3,3]):[3,1];case 1:return[4,e.load(t)];case 2:r=o.sent(),o.label=3;case 3:return i=G(r.getPages(),n),[2,this.embedPages(i)]}}))}))},e.prototype.embedPage=function(t,e,n){return i(this,void 0,void 0,(function(){return o(this,(function(r){switch(r.label){case 0:return On(t,"page",[[Ad,"PDFPage"]]),[4,this.embedPages([t],[e],[n])];case 1:return[2,r.sent()[0]]}}))}))},e.prototype.embedPages=function(t,e,n){return void 0===e&&(e=[]),void 0===n&&(n=[]),i(this,void 0,void 0,(function(){var r,i,a,s,l,h,u,c,d,f,p,g,v;return o(this,(function(o){switch(o.label){case 0:if(0===t.length)return[2,[]];for(h=0,u=t.length-1;h<u;h++)if(r=t[h],i=t[h+1],r.node.context!==i.node.context)throw new Qn;a=t[0].node.context,s=a===this.context?function(t){return t}:Vo.for(a,this.context).copy,l=new Array(t.length),h=0,u=t.length,o.label=1;case 1:return h<u?(c=s(t[h].node),d=e[h],f=n[h],[4,Tl.for(c,d,f)]):[3,4];case 2:p=o.sent(),g=this.context.nextRef(),l[h]=nd.of(g,this,p),o.label=3;case 3:return h++,[3,1];case 4:return(v=this.embeddedPages).push.apply(v,l),[2,l]}}))}))},e.prototype.flush=function(){return i(this,void 0,void 0,(function(){return o(this,(function(t){switch(t.label){case 0:return[4,this.embedAll(this.fonts)];case 1:return t.sent(),[4,this.embedAll(this.images)];case 2:return t.sent(),[4,this.embedAll(this.embeddedPages)];case 3:return t.sent(),[4,this.embedAll(this.embeddedFiles)];case 4:return t.sent(),[4,this.embedAll(this.javaScripts)];case 5:return t.sent(),[2]}}))}))},e.prototype.save=function(t){return void 0===t&&(t={}),i(this,void 0,void 0,(function(){var e,n,r,i,a,s,l,h,u;return o(this,(function(o){switch(o.label){case 0:return e=t.useObjectStreams,n=void 0===e||e,r=t.addDefaultPage,i=void 0===r||r,a=t.objectsPerTick,s=void 0===a?50:a,l=t.updateFieldAppearances,h=void 0===l||l,On(n,"useObjectStreams",["boolean"]),On(i,"addDefaultPage",["boolean"]),On(s,"objectsPerTick",["number"]),On(h,"updateFieldAppearances",["boolean"]),i&&0===this.getPageCount()&&this.addPage(),h&&(u=this.formCache.getValue())&&u.updateFieldAppearances(),[4,this.flush()];case 1:return o.sent(),[2,(n?Zo:Go).forContext(this.context,s).serializeToBuffer()]}}))}))},e.prototype.saveAsBase64=function(t){return void 0===t&&(t={}),i(this,void 0,void 0,(function(){var e,n,r,i,a;return o(this,(function(o){switch(o.label){case 0:return e=t.dataUri,n=void 0!==e&&e,r=function(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(t);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(t,r[i])&&(n[r[i]]=t[r[i]])}return n}(t,["dataUri"]),On(n,"dataUri",["boolean"]),[4,this.save(r)];case 1:return i=o.sent(),a=c(i),[2,n?"data:application/pdf;base64,"+a:a]}}))}))},e.prototype.findPageForAnnotationRef=function(t){for(var e=this.getPages(),n=0,r=e.length;n<r;n++){var i=e[n],o=i.node.Annots();if(void 0!==(null==o?void 0:o.indexOf(t)))return i}},e.prototype.embedAll=function(t){return i(this,void 0,void 0,(function(){var e,n;return o(this,(function(r){switch(r.label){case 0:e=0,n=t.length,r.label=1;case 1:return e<n?[4,t[e].embed()]:[3,4];case 2:r.sent(),r.label=3;case 3:return e++,[3,1];case 4:return[2]}}))}))},e.prototype.updateInfoDict=function(){var t="pdf-lib (https://github.com/Hopding/pdf-lib)",e=new Date,n=this.getInfoDict();this.setProducer(t),this.setModificationDate(e),n.get(Fo.of("Creator"))||this.setCreator(t),n.get(Fo.of("CreationDate"))||this.setCreationDate(e)},e.prototype.getInfoDict=function(){var t=this.context.lookup(this.context.trailerInfo.Info);if(t instanceof Co)return t;var e=this.context.obj({});return this.context.trailerInfo.Info=this.context.register(e),e},e.prototype.assertFontkit=function(){if(!this.fontkit)throw new Sc;return this.fontkit},e}();function Cd(t){if(!(t instanceof Yo||t instanceof na))throw new Hn([Yo,na],t)}(wd=t.BlendMode||(t.BlendMode={})).Normal="Normal",wd.Multiply="Multiply",wd.Screen="Screen",wd.Overlay="Overlay",wd.Darken="Darken",wd.Lighten="Lighten",wd.ColorDodge="ColorDodge",wd.ColorBurn="ColorBurn",wd.HardLight="HardLight",wd.SoftLight="SoftLight",wd.Difference="Difference",wd.Exclusion="Exclusion";var Ad=function(){function e(t,e,n){this.fontSize=24,this.fontColor=Uu(0,0,0),this.lineHeight=24,this.x=0,this.y=0,On(t,"leafNode",[[Uo,"PDFPageLeaf"]]),On(e,"ref",[[Ro,"PDFRef"]]),On(n,"doc",[[Sd,"PDFDocument"]]),this.node=t,this.ref=e,this.doc=n}return e.prototype.setRotation=function(t){var e=Wh(t);jn(e,"degreesAngle",90),this.node.set(Fo.of("Rotate"),this.doc.context.obj(e))},e.prototype.getRotation=function(){var t=this.node.Rotate();return Eh(t?t.asNumber():0)},e.prototype.setSize=function(t,e){On(t,"width",["number"]),On(e,"height",["number"]);var n=this.getMediaBox();this.setMediaBox(n.x,n.y,t,e);var r=this.getCropBox(),i=this.getBleedBox(),o=this.getTrimBox(),a=this.getArtBox(),s=this.node.CropBox(),l=this.node.BleedBox(),h=this.node.TrimBox(),u=this.node.ArtBox();s&&wn(r,n)&&this.setCropBox(n.x,n.y,t,e),l&&wn(i,n)&&this.setBleedBox(n.x,n.y,t,e),h&&wn(o,n)&&this.setTrimBox(n.x,n.y,t,e),u&&wn(a,n)&&this.setArtBox(n.x,n.y,t,e)},e.prototype.setWidth=function(t){On(t,"width",["number"]),this.setSize(t,this.getSize().height)},e.prototype.setHeight=function(t){On(t,"height",["number"]),this.setSize(this.getSize().width,t)},e.prototype.setMediaBox=function(t,e,n,r){On(t,"x",["number"]),On(e,"y",["number"]),On(n,"width",["number"]),On(r,"height",["number"]);var i=this.doc.context.obj([t,e,t+n,e+r]);this.node.set(Fo.MediaBox,i)},e.prototype.setCropBox=function(t,e,n,r){On(t,"x",["number"]),On(e,"y",["number"]),On(n,"width",["number"]),On(r,"height",["number"]);var i=this.doc.context.obj([t,e,t+n,e+r]);this.node.set(Fo.CropBox,i)},e.prototype.setBleedBox=function(t,e,n,r){On(t,"x",["number"]),On(e,"y",["number"]),On(n,"width",["number"]),On(r,"height",["number"]);var i=this.doc.context.obj([t,e,t+n,e+r]);this.node.set(Fo.BleedBox,i)},e.prototype.setTrimBox=function(t,e,n,r){On(t,"x",["number"]),On(e,"y",["number"]),On(n,"width",["number"]),On(r,"height",["number"]);var i=this.doc.context.obj([t,e,t+n,e+r]);this.node.set(Fo.TrimBox,i)},e.prototype.setArtBox=function(t,e,n,r){On(t,"x",["number"]),On(e,"y",["number"]),On(n,"width",["number"]),On(r,"height",["number"]);var i=this.doc.context.obj([t,e,t+n,e+r]);this.node.set(Fo.ArtBox,i)},e.prototype.getSize=function(){var t=this.getMediaBox();return{width:t.width,height:t.height}},e.prototype.getWidth=function(){return this.getSize().width},e.prototype.getHeight=function(){return this.getSize().height},e.prototype.getMediaBox=function(){return this.node.MediaBox().asRectangle()},e.prototype.getCropBox=function(){var t,e=this.node.CropBox();return null!==(t=null==e?void 0:e.asRectangle())&&void 0!==t?t:this.getMediaBox()},e.prototype.getBleedBox=function(){var t,e=this.node.BleedBox();return null!==(t=null==e?void 0:e.asRectangle())&&void 0!==t?t:this.getCropBox()},e.prototype.getTrimBox=function(){var t,e=this.node.TrimBox();return null!==(t=null==e?void 0:e.asRectangle())&&void 0!==t?t:this.getCropBox()},e.prototype.getArtBox=function(){var t,e=this.node.ArtBox();return null!==(t=null==e?void 0:e.asRectangle())&&void 0!==t?t:this.getCropBox()},e.prototype.translateContent=function(t,e){On(t,"x",["number"]),On(e,"y",["number"]),this.node.normalize(),this.getContentStream();var n=this.createContentStream(au(),Yh(t,e)),r=this.doc.context.register(n),i=this.createContentStream(su()),o=this.doc.context.register(i);this.node.wrapContentStreams(r,o)},e.prototype.scale=function(t,e){On(t,"x",["number"]),On(e,"y",["number"]),this.setSize(this.getWidth()*t,this.getHeight()*e),this.scaleContent(t,e),this.scaleAnnotations(t,e)},e.prototype.scaleContent=function(t,e){On(t,"x",["number"]),On(e,"y",["number"]),this.node.normalize(),this.getContentStream();var n=this.createContentStream(au(),Jh(t,e)),r=this.doc.context.register(n),i=this.createContentStream(su()),o=this.doc.context.register(i);this.node.wrapContentStreams(r,o)},e.prototype.scaleAnnotations=function(t,e){On(t,"x",["number"]),On(e,"y",["number"]);var n=this.node.Annots();if(n)for(var r=0;r<n.size();r++){var i=n.lookup(r);i instanceof Co&&this.scaleAnnot(i,t,e)}},e.prototype.resetPosition=function(){this.getContentStream(!1),this.x=0,this.y=0},e.prototype.setFont=function(t){On(t,"font",[[rd,"PDFFont"]]),this.font=t,this.fontKey=this.node.newFontDictionary(this.font.name,this.font.ref)},e.prototype.setFontSize=function(t){On(t,"fontSize",["number"]),this.fontSize=t},e.prototype.setFontColor=function(t){On(t,"fontColor",[[Object,"Color"]]),this.fontColor=t},e.prototype.setLineHeight=function(t){On(t,"lineHeight",["number"]),this.lineHeight=t},e.prototype.getPosition=function(){return{x:this.x,y:this.y}},e.prototype.getX=function(){return this.x},e.prototype.getY=function(){return this.y},e.prototype.moveTo=function(t,e){On(t,"x",["number"]),On(e,"y",["number"]),this.x=t,this.y=e},e.prototype.moveDown=function(t){On(t,"yDecrease",["number"]),this.y-=t},e.prototype.moveUp=function(t){On(t,"yIncrease",["number"]),this.y+=t},e.prototype.moveLeft=function(t){On(t,"xDecrease",["number"]),this.x-=t},e.prototype.moveRight=function(t){On(t,"xIncrease",["number"]),this.x+=t},e.prototype.pushOperators=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];Bn(t,"operator",[[Oo,"PDFOperator"]]);var n=this.getContentStream();n.push.apply(n,t)},e.prototype.drawText=function(e,n){var r,i,o,a,s,l,h;void 0===n&&(n={}),On(e,"text",["string"]),Dn(n.color,"options.color",[[Object,"Color"]]),En(n.opacity,"opacity.opacity",0,1),Dn(n.font,"options.font",[[rd,"PDFFont"]]),Dn(n.size,"options.size",["number"]),Dn(n.rotate,"options.rotate",[[Object,"Rotation"]]),Dn(n.xSkew,"options.xSkew",[[Object,"Rotation"]]),Dn(n.ySkew,"options.ySkew",[[Object,"Rotation"]]),Dn(n.x,"options.x",["number"]),Dn(n.y,"options.y",["number"]),Dn(n.lineHeight,"options.lineHeight",["number"]),Dn(n.maxWidth,"options.maxWidth",["number"]),Dn(n.wordBreaks,"options.wordBreaks",[Array]),An(n.blendMode,"options.blendMode",t.BlendMode);for(var u=this.setOrEmbedFont(n.font),c=u.oldFont,d=u.newFont,f=u.newFontKey,p=n.size||this.fontSize,g=n.wordBreaks||this.doc.defaultWordBreaks,v=void 0===n.maxWidth?T(S(e)):O(e,g,n.maxWidth,(function(t){return d.widthOfTextAtSize(t,p)})),y=new Array(v.length),m=0,b=v.length;m<b;m++)y[m]=d.encodeText(v[m]);var w=this.maybeEmbedGraphicsState({opacity:n.opacity,blendMode:n.blendMode}),x=this.getContentStream();x.push.apply(x,ac(y,{color:null!==(r=n.color)&&void 0!==r?r:this.fontColor,font:f,size:p,rotate:null!==(i=n.rotate)&&void 0!==i?i:Eh(0),xSkew:null!==(o=n.xSkew)&&void 0!==o?o:Eh(0),ySkew:null!==(a=n.ySkew)&&void 0!==a?a:Eh(0),x:null!==(s=n.x)&&void 0!==s?s:this.x,y:null!==(l=n.y)&&void 0!==l?l:this.y,lineHeight:null!==(h=n.lineHeight)&&void 0!==h?h:this.lineHeight,graphicsState:w})),n.font&&(c?this.setFont(c):this.resetFont())},e.prototype.drawImage=function(e,n){var r,i,o,a,s,l,h;void 0===n&&(n={}),On(e,"image",[[id,"PDFImage"]]),Dn(n.x,"options.x",["number"]),Dn(n.y,"options.y",["number"]),Dn(n.width,"options.width",["number"]),Dn(n.height,"options.height",["number"]),Dn(n.rotate,"options.rotate",[[Object,"Rotation"]]),Dn(n.xSkew,"options.xSkew",[[Object,"Rotation"]]),Dn(n.ySkew,"options.ySkew",[[Object,"Rotation"]]),En(n.opacity,"opacity.opacity",0,1),An(n.blendMode,"options.blendMode",t.BlendMode);var u=this.node.newXObject("Image",e.ref),c=this.maybeEmbedGraphicsState({opacity:n.opacity,blendMode:n.blendMode}),d=this.getContentStream();d.push.apply(d,sc(u,{x:null!==(r=n.x)&&void 0!==r?r:this.x,y:null!==(i=n.y)&&void 0!==i?i:this.y,width:null!==(o=n.width)&&void 0!==o?o:e.size().width,height:null!==(a=n.height)&&void 0!==a?a:e.size().height,rotate:null!==(s=n.rotate)&&void 0!==s?s:Eh(0),xSkew:null!==(l=n.xSkew)&&void 0!==l?l:Eh(0),ySkew:null!==(h=n.ySkew)&&void 0!==h?h:Eh(0),graphicsState:c}))},e.prototype.drawPage=function(e,n){var r,i,o,a,s;void 0===n&&(n={}),On(e,"embeddedPage",[[nd,"PDFEmbeddedPage"]]),Dn(n.x,"options.x",["number"]),Dn(n.y,"options.y",["number"]),Dn(n.xScale,"options.xScale",["number"]),Dn(n.yScale,"options.yScale",["number"]),Dn(n.width,"options.width",["number"]),Dn(n.height,"options.height",["number"]),Dn(n.rotate,"options.rotate",[[Object,"Rotation"]]),Dn(n.xSkew,"options.xSkew",[[Object,"Rotation"]]),Dn(n.ySkew,"options.ySkew",[[Object,"Rotation"]]),En(n.opacity,"opacity.opacity",0,1),An(n.blendMode,"options.blendMode",t.BlendMode);var l=this.node.newXObject("EmbeddedPdfPage",e.ref),h=this.maybeEmbedGraphicsState({opacity:n.opacity,blendMode:n.blendMode}),u=void 0!==n.width?n.width/e.width:void 0!==n.xScale?n.xScale:1,c=void 0!==n.height?n.height/e.height:void 0!==n.yScale?n.yScale:1,d=this.getContentStream();d.push.apply(d,lc(l,{x:null!==(r=n.x)&&void 0!==r?r:this.x,y:null!==(i=n.y)&&void 0!==i?i:this.y,xScale:u,yScale:c,rotate:null!==(o=n.rotate)&&void 0!==o?o:Eh(0),xSkew:null!==(a=n.xSkew)&&void 0!==a?a:Eh(0),ySkew:null!==(s=n.ySkew)&&void 0!==s?s:Eh(0),graphicsState:h}))},e.prototype.drawSvgPath=function(e,n){var r,i,o,a,s,l,h,u,c;void 0===n&&(n={}),On(e,"path",["string"]),Dn(n.x,"options.x",["number"]),Dn(n.y,"options.y",["number"]),Dn(n.scale,"options.scale",["number"]),Dn(n.rotate,"options.rotate",[[Object,"Rotation"]]),Dn(n.borderWidth,"options.borderWidth",["number"]),Dn(n.color,"options.color",[[Object,"Color"]]),En(n.opacity,"opacity.opacity",0,1),Dn(n.borderColor,"options.borderColor",[[Object,"Color"]]),Dn(n.borderDashArray,"options.borderDashArray",[Array]),Dn(n.borderDashPhase,"options.borderDashPhase",["number"]),An(n.borderLineCap,"options.borderLineCap",t.LineCapStyle),En(n.borderOpacity,"options.borderOpacity",0,1),An(n.blendMode,"options.blendMode",t.BlendMode);var d=this.maybeEmbedGraphicsState({opacity:n.opacity,borderOpacity:n.borderOpacity,blendMode:n.blendMode});"color"in n||"borderColor"in n||(n.borderColor=Uu(0,0,0));var f=this.getContentStream();f.push.apply(f,pc(e,{x:null!==(r=n.x)&&void 0!==r?r:this.x,y:null!==(i=n.y)&&void 0!==i?i:this.y,scale:n.scale,rotate:null!==(o=n.rotate)&&void 0!==o?o:Eh(0),color:null!==(a=n.color)&&void 0!==a?a:void 0,borderColor:null!==(s=n.borderColor)&&void 0!==s?s:void 0,borderWidth:null!==(l=n.borderWidth)&&void 0!==l?l:0,borderDashArray:null!==(h=n.borderDashArray)&&void 0!==h?h:void 0,borderDashPhase:null!==(u=n.borderDashPhase)&&void 0!==u?u:void 0,borderLineCap:null!==(c=n.borderLineCap)&&void 0!==c?c:void 0,graphicsState:d}))},e.prototype.drawLine=function(e){var n,r,i,o,a;On(e.start,"options.start",[[Object,"{ x: number, y: number }"]]),On(e.end,"options.end",[[Object,"{ x: number, y: number }"]]),On(e.start.x,"options.start.x",["number"]),On(e.start.y,"options.start.y",["number"]),On(e.end.x,"options.end.x",["number"]),On(e.end.y,"options.end.y",["number"]),Dn(e.thickness,"options.thickness",["number"]),Dn(e.color,"options.color",[[Object,"Color"]]),Dn(e.dashArray,"options.dashArray",[Array]),Dn(e.dashPhase,"options.dashPhase",["number"]),An(e.lineCap,"options.lineCap",t.LineCapStyle),En(e.opacity,"opacity.opacity",0,1),An(e.blendMode,"options.blendMode",t.BlendMode);var s=this.maybeEmbedGraphicsState({borderOpacity:e.opacity,blendMode:e.blendMode});"color"in e||(e.color=Uu(0,0,0));var l=this.getContentStream();l.push.apply(l,hc({start:e.start,end:e.end,thickness:null!==(n=e.thickness)&&void 0!==n?n:1,color:null!==(r=e.color)&&void 0!==r?r:void 0,dashArray:null!==(i=e.dashArray)&&void 0!==i?i:void 0,dashPhase:null!==(o=e.dashPhase)&&void 0!==o?o:void 0,lineCap:null!==(a=e.lineCap)&&void 0!==a?a:void 0,graphicsState:s}))},e.prototype.drawRectangle=function(e){var n,r,i,o,a,s,l,h,u,c,d,f,p;void 0===e&&(e={}),Dn(e.x,"options.x",["number"]),Dn(e.y,"options.y",["number"]),Dn(e.width,"options.width",["number"]),Dn(e.height,"options.height",["number"]),Dn(e.rotate,"options.rotate",[[Object,"Rotation"]]),Dn(e.xSkew,"options.xSkew",[[Object,"Rotation"]]),Dn(e.ySkew,"options.ySkew",[[Object,"Rotation"]]),Dn(e.borderWidth,"options.borderWidth",["number"]),Dn(e.color,"options.color",[[Object,"Color"]]),En(e.opacity,"opacity.opacity",0,1),Dn(e.borderColor,"options.borderColor",[[Object,"Color"]]),Dn(e.borderDashArray,"options.borderDashArray",[Array]),Dn(e.borderDashPhase,"options.borderDashPhase",["number"]),An(e.borderLineCap,"options.borderLineCap",t.LineCapStyle),En(e.borderOpacity,"options.borderOpacity",0,1),An(e.blendMode,"options.blendMode",t.BlendMode);var g=this.maybeEmbedGraphicsState({opacity:e.opacity,borderOpacity:e.borderOpacity,blendMode:e.blendMode});"color"in e||"borderColor"in e||(e.color=Uu(0,0,0));var v=this.getContentStream();v.push.apply(v,uc({x:null!==(n=e.x)&&void 0!==n?n:this.x,y:null!==(r=e.y)&&void 0!==r?r:this.y,width:null!==(i=e.width)&&void 0!==i?i:150,height:null!==(o=e.height)&&void 0!==o?o:100,rotate:null!==(a=e.rotate)&&void 0!==a?a:Eh(0),xSkew:null!==(s=e.xSkew)&&void 0!==s?s:Eh(0),ySkew:null!==(l=e.ySkew)&&void 0!==l?l:Eh(0),borderWidth:null!==(h=e.borderWidth)&&void 0!==h?h:0,color:null!==(u=e.color)&&void 0!==u?u:void 0,borderColor:null!==(c=e.borderColor)&&void 0!==c?c:void 0,borderDashArray:null!==(d=e.borderDashArray)&&void 0!==d?d:void 0,borderDashPhase:null!==(f=e.borderDashPhase)&&void 0!==f?f:void 0,graphicsState:g,borderLineCap:null!==(p=e.borderLineCap)&&void 0!==p?p:void 0}))},e.prototype.drawSquare=function(t){void 0===t&&(t={});var e=t.size;Dn(e,"size",["number"]),this.drawRectangle(r(r({},t),{width:e,height:e}))},e.prototype.drawEllipse=function(e){var n,r,i,o,a,s,l,h,u,c,d;void 0===e&&(e={}),Dn(e.x,"options.x",["number"]),Dn(e.y,"options.y",["number"]),Dn(e.xScale,"options.xScale",["number"]),Dn(e.yScale,"options.yScale",["number"]),Dn(e.rotate,"options.rotate",[[Object,"Rotation"]]),Dn(e.color,"options.color",[[Object,"Color"]]),En(e.opacity,"opacity.opacity",0,1),Dn(e.borderColor,"options.borderColor",[[Object,"Color"]]),En(e.borderOpacity,"options.borderOpacity",0,1),Dn(e.borderWidth,"options.borderWidth",["number"]),Dn(e.borderDashArray,"options.borderDashArray",[Array]),Dn(e.borderDashPhase,"options.borderDashPhase",["number"]),An(e.borderLineCap,"options.borderLineCap",t.LineCapStyle),An(e.blendMode,"options.blendMode",t.BlendMode);var f=this.maybeEmbedGraphicsState({opacity:e.opacity,borderOpacity:e.borderOpacity,blendMode:e.blendMode});"color"in e||"borderColor"in e||(e.color=Uu(0,0,0));var p=this.getContentStream();p.push.apply(p,fc({x:null!==(n=e.x)&&void 0!==n?n:this.x,y:null!==(r=e.y)&&void 0!==r?r:this.y,xScale:null!==(i=e.xScale)&&void 0!==i?i:100,yScale:null!==(o=e.yScale)&&void 0!==o?o:100,rotate:null!==(a=e.rotate)&&void 0!==a?a:void 0,color:null!==(s=e.color)&&void 0!==s?s:void 0,borderColor:null!==(l=e.borderColor)&&void 0!==l?l:void 0,borderWidth:null!==(h=e.borderWidth)&&void 0!==h?h:0,borderDashArray:null!==(u=e.borderDashArray)&&void 0!==u?u:void 0,borderDashPhase:null!==(c=e.borderDashPhase)&&void 0!==c?c:void 0,borderLineCap:null!==(d=e.borderLineCap)&&void 0!==d?d:void 0,graphicsState:f}))},e.prototype.drawCircle=function(t){void 0===t&&(t={});var e=t.size,n=void 0===e?100:e;Dn(n,"size",["number"]),this.drawEllipse(r(r({},t),{xScale:n,yScale:n}))},e.prototype.setOrEmbedFont=function(t){var e=this.font,n=this.fontKey;return t?this.setFont(t):this.getFont(),{oldFont:e,oldFontKey:n,newFont:this.font,newFontKey:this.fontKey}},e.prototype.getFont=function(){if(!this.font||!this.fontKey){var e=this.doc.embedStandardFont(t.StandardFonts.Helvetica);this.setFont(e)}return[this.font,this.fontKey]},e.prototype.resetFont=function(){this.font=void 0,this.fontKey=void 0},e.prototype.getContentStream=function(t){return void 0===t&&(t=!0),t&&this.contentStream||(this.contentStream=this.createContentStream(),this.contentStreamRef=this.doc.context.register(this.contentStream),this.node.addContentStream(this.contentStreamRef)),this.contentStream},e.prototype.createContentStream=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var n=this.doc.context.obj({}),r=Eo.of(n,t);return r},e.prototype.maybeEmbedGraphicsState=function(t){var e=t.opacity,n=t.borderOpacity,r=t.blendMode;if(void 0!==e||void 0!==n||void 0!==r){var i=this.doc.context.obj({Type:"ExtGState",ca:e,CA:n,BM:r});return this.node.newExtGState("GS",i)}},e.prototype.scaleAnnot=function(t,e,n){for(var r=["RD","CL","Vertices","QuadPoints","L","Rect"],i=0,o=r.length;i<o;i++){var a=t.lookup(Fo.of(r[i]));a instanceof fo&&a.scalePDFNumbers(e,n)}var s=t.lookup(Fo.of("InkList"));if(s instanceof fo)for(i=0,o=s.size();i<o;i++){var l=s.lookup(i);l instanceof fo&&l.scalePDFNumbers(e,n)}},e.of=function(t,n,r){return new e(t,n,r)},e.create=function(t){On(t,"doc",[[Sd,"PDFDocument"]]);var n=Ro.of(-1),r=Uo.withContextAndParent(t.context,n);return new e(r,t.context.register(r),t)},e}(),Td=function(e){function r(t,n,r){var i=e.call(this,t,n,r)||this;return On(t,"acroButton",[[Zl,"PDFAcroPushButton"]]),i.acroField=t,i}return n(r,e),r.prototype.setImage=function(e,n){void 0===n&&(n=t.ImageAlignment.Center);for(var r=this.acroField.getWidgets(),i=0,o=r.length;i<o;i++){var a=r[i],s=this.createImageAppearanceStream(a,e,n);this.updateWidgetAppearances(a,{normal:s})}this.markAsClean()},r.prototype.setFontSize=function(t){In(t,"fontSize"),this.acroField.setFontSize(t),this.markAsDirty()},r.prototype.addToPage=function(t,e,n){var r,i,o,a,s,l,h,u,c,d,f;Dn(t,"text",["string"]),Dn(e,"page",[[Ad,"PDFPage"]]),ad(n);var p=this.createWidget({x:(null!==(r=null==n?void 0:n.x)&&void 0!==r?r:0)-(null!==(i=null==n?void 0:n.borderWidth)&&void 0!==i?i:0)/2,y:(null!==(o=null==n?void 0:n.y)&&void 0!==o?o:0)-(null!==(a=null==n?void 0:n.borderWidth)&&void 0!==a?a:0)/2,width:null!==(s=null==n?void 0:n.width)&&void 0!==s?s:100,height:null!==(l=null==n?void 0:n.height)&&void 0!==l?l:50,textColor:null!==(h=null==n?void 0:n.textColor)&&void 0!==h?h:Uu(0,0,0),backgroundColor:null!==(u=null==n?void 0:n.backgroundColor)&&void 0!==u?u:Uu(.75,.75,.75),borderColor:null==n?void 0:n.borderColor,borderWidth:null!==(c=null==n?void 0:n.borderWidth)&&void 0!==c?c:0,rotate:null!==(d=null==n?void 0:n.rotate)&&void 0!==d?d:Eh(0),caption:t,hidden:null==n?void 0:n.hidden,page:e.ref}),g=this.doc.context.register(p.dict);this.acroField.addWidget(g);var v=null!==(f=null==n?void 0:n.font)&&void 0!==f?f:this.doc.getForm().getDefaultFont();this.updateWidgetAppearance(p,v),e.node.addAnnot(g)},r.prototype.needsAppearancesUpdate=function(){var t;if(this.isDirty())return!0;for(var e=this.acroField.getWidgets(),n=0,r=e.length;n<r;n++){if(!((null===(t=e[n].getAppearances())||void 0===t?void 0:t.normal)instanceof Ao))return!0}return!1},r.prototype.defaultUpdateAppearances=function(t){On(t,"font",[[rd,"PDFFont"]]),this.updateAppearances(t)},r.prototype.updateAppearances=function(t,e){On(t,"font",[[rd,"PDFFont"]]),Dn(e,"provider",[Function]);for(var n=this.acroField.getWidgets(),r=0,i=n.length;r<i;r++){var o=n[r];this.updateWidgetAppearance(o,t,e)}},r.prototype.updateWidgetAppearance=function(t,e,n){var r=Kc((null!=n?n:Qc)(this,t,e));this.updateWidgetAppearanceWithFont(t,e,r)},r.of=function(t,e,n){return new r(t,e,n)},r}(sd);t.AppearanceCharacteristics=Il,t.Cache=Ln,t.CharCodes=mr,t.CombedTextLayoutError=Nc,t.CorruptPageTreeError=nr,t.CustomFontEmbedder=ra,t.CustomFontSubsetEmbedder=ia,t.EncryptedPDFError=Fc,t.ExceededMaxLengthError=Ec,t.FieldAlreadyExistsError=Rc,t.FieldExistsAsNonTerminalError=Dc,t.FileEmbedder=aa,t.FontkitNotRegisteredError=Sc,t.ForeignPageError=Cc,t.IndexOutOfBoundsError=rr,t.InvalidAcroFieldValueError=ir,t.InvalidFieldNamePartError=Oc,t.InvalidMaxLengthError=jc,t.InvalidPDFDateStringError=tr,t.InvalidTargetIndexError=er,t.JpegEmbedder=ha,t.MethodNotImplementedError=Kn,t.MissingCatalogError=Zn,t.MissingDAEntryError=ar,t.MissingKeywordError=yr,t.MissingOnValueCheckError=zc,t.MissingPDFHeaderError=vr,t.MissingPageContentsEmbeddingError=Yn,t.MissingTfOperatorError=sr,t.MultiSelectValueError=or,t.NextByteAssertionError=ur,t.NoSuchFieldError=Tc,t.NumberParsingError=lr,t.PDFAcroButton=Wl,t.PDFAcroCheckBox=ql,t.PDFAcroChoice=Kl,t.PDFAcroComboBox=Gl,t.PDFAcroField=El,t.PDFAcroForm=sh,t.PDFAcroListBox=Jl,t.PDFAcroNonTerminal=Hl,t.PDFAcroPushButton=Zl,t.PDFAcroRadioButton=Yl,t.PDFAcroSignature=_l,t.PDFAcroTerminal=Vl,t.PDFAcroText=Xl,t.PDFAnnotation=Ml,t.PDFArray=fo,t.PDFArrayIsNotRectangleError=$n,t.PDFBool=go,t.PDFButton=Td,t.PDFCatalog=lh,t.PDFCheckBox=ld,t.PDFContentStream=Eo,t.PDFContext=Io,t.PDFCrossRefSection=Wo,t.PDFCrossRefStream=Xo,t.PDFDict=Co,t.PDFDocument=Sd,t.PDFDropdown=hd,t.PDFEmbeddedPage=nd,t.PDFField=sd,t.PDFFlateStream=No,t.PDFFont=rd,t.PDFForm=gd,t.PDFHeader=ho,t.PDFHexString=Yo,t.PDFImage=id,t.PDFInvalidObject=Ho,t.PDFInvalidObjectParsingError=dr,t.PDFJavaScript=kd,t.PDFName=Fo,t.PDFNull=So,t.PDFNumber=co,t.PDFObject=uo,t.PDFObjectCopier=Vo,t.PDFObjectParser=Ch,t.PDFObjectParsingError=cr,t.PDFObjectStream=Ko,t.PDFObjectStreamParser=Ah,t.PDFOperator=Oo,t.PDFOperatorNames=Bo,t.PDFOptionList=ud,t.PDFPage=Ad,t.PDFPageEmbedder=Tl,t.PDFPageLeaf=Uo,t.PDFPageTree=hh,t.PDFParser=Ph,t.PDFParsingError=hr,t.PDFRadioGroup=cd,t.PDFRawStream=To,t.PDFRef=Ro,t.PDFSignature=dd,t.PDFStream=Ao,t.PDFStreamParsingError=fr,t.PDFStreamWriter=Zo,t.PDFString=na,t.PDFTextField=fd,t.PDFTrailer=qo,t.PDFTrailerDict=Lo,t.PDFWidgetAnnotation=Ul,t.PDFWriter=Go,t.PDFXRefStreamParser=Th,t.PageEmbeddingMismatchedContextError=Qn,t.PageSizes=bd,t.PngEmbedder=ul,t.PrivateConstructorError=Gn,t.RemovePageFromEmptyDocumentError=Ac,t.ReparseError=Xn,t.RichTextFieldReadError=Bc,t.StalledParserError=gr,t.StandardFontEmbedder=Jo,t.StandardFontValues=mn,t.UnbalancedParenthesisError=pr,t.UnexpectedFieldTypeError=Pc,t.UnexpectedObjectTypeError=Hn,t.UnrecognizedStreamTypeError=Jn,t.UnsupportedEncodingError=_n,t.ViewerPreferences=Bl,t.addRandomSuffix=function(t,e){return void 0===e&&(e=4),t+"-"+Math.floor(Math.random()*Math.pow(10,e))},t.adjustDimsForRotation=Lh,t.appendBezierCurve=hu,t.appendQuadraticCurve=uu,t.arrayAsString=U,t.asNumber=Bh,t.asPDFName=Oh,t.asPDFNumber=Dh,t.assertEachIs=Bn,t.assertInteger=Mn,t.assertIs=On,t.assertIsOneOf=Cn,t.assertIsOneOfOrUndefined=An,t.assertIsSubset=Tn,t.assertMultiple=jn,t.assertOrUndefined=Dn,t.assertPositive=In,t.assertRange=Nn,t.assertRangeOrUndefined=En,t.backtick=xn,t.beginMarkedContent=Eu,t.beginText=xu,t.breakTextIntoLines=O,t.byAscendingId=V,t.bytesFor=ct,t.canBeConvertedToUint8Array=H,t.charAtIndex=z,t.charFromCode=b,t.charFromHexCode=w,t.charSplit=R,t.cleanText=S,t.clip=Gh,t.clipEvenOdd=function(){return Oo.of(Bo.ClipEvenOdd)},t.closePath=cu,t.cmyk=Vu,t.colorToComponents=_u,t.componentsToColor=Hu,t.concatTransformationMatrix=Zh,t.copyStringIntoBuffer=k,t.createPDFAcroField=$l,t.createPDFAcroFields=Ql,t.createTypeErrorMsg=Rn,t.createValueErrorMsg=Sn,t.decodeFromBase64=d,t.decodeFromBase64DataUri=p,t.decodePDFRawStream=Al,t.defaultButtonAppearanceProvider=Qc,t.defaultCheckBoxAppearanceProvider=Yc,t.defaultDropdownAppearanceProvider=td,t.defaultOptionListAppearanceProvider=ed,t.defaultRadioGroupAppearanceProvider=Jc,t.defaultTextFieldAppearanceProvider=$c,t.degrees=Eh,t.degreesToRadians=Ih,t.drawButton=bc,t.drawCheckBox=yc,t.drawCheckMark=gc,t.drawEllipse=fc,t.drawEllipsePath=dc,t.drawImage=sc,t.drawLine=hc,t.drawLinesOfText=ac,t.drawObject=Pu,t.drawOptionList=kc,t.drawPage=lc,t.drawRadioButton=mc,t.drawRectangle=uc,t.drawSvgPath=pc,t.drawText=function(t,e){return[au(),e.graphicsState&&ou(e.graphicsState),xu(),Ku(e.color),Fu(e.font,e.size),Tu(Vh(e.rotate),Vh(e.xSkew),Vh(e.ySkew),e.x,e.y),wu(t),ku(),su()].filter(Boolean)},t.drawTextField=xc,t.drawTextLines=wc,t.encodeToBase64=c,t.endMarkedContent=ju,t.endPath=mu,t.endText=ku,t.error=dt,t.escapeRegExp=F,t.escapedNewlineChars=C,t.fill=vu,t.fillAndStroke=yu,t.findLastMatch=N,t.getType=Pn,t.grayscale=Iu,t.hasSurrogates=J,t.hasUtf16BOM=lt,t.highSurrogate=Q,t.isNewlineChar=A,t.isStandardFont=bn,t.isType=zn,t.isWithinBMP=Y,t.last=E,t.layoutCombedText=qc,t.layoutMultilineText=Wc,t.layoutSinglelineText=Lc,t.lineSplit=T,t.lineTo=fu,t.lowSurrogate=$,t.mergeIntoTypedArray=M,t.mergeLines=P,t.mergeUint8Arrays=I,t.moveText=function(t,e){return Oo.of(Bo.MoveText,[Dh(t),Dh(e)])},t.moveTo=du,t.newlineChars=["\n","\f","\r","\v"],t.nextLine=bu,t.normalizeAppearance=Kc,t.numberToString=ht,t.padStart=x,t.parseDate=B,t.pdfDocEncodingDecode=qn,t.pluckIndices=G,t.popGraphicsState=su,t.pushGraphicsState=au,t.radians=function(e){return On(e,"radianAngle",["number"]),{type:t.RotationTypes.Radians,angle:e}},t.radiansToDegrees=Uh,t.range=K,t.rectangle=pu,t.rectanglesAreEqual=wn,t.reduceRotation=qh,t.restoreDashPattern=function(){return eu([],0)},t.reverseArray=q,t.rgb=Uu,t.rotateAndSkewTextDegreesAndTranslate=function(t,e,n,r,i){return Tu(Ih(Bh(t)),Ih(Bh(e)),Ih(Bh(n)),r,i)},t.rotateAndSkewTextRadiansAndTranslate=Tu,t.rotateDegrees=$h,t.rotateInPlace=vc,t.rotateRadians=Qh,t.rotateRectangle=Kh,t.scale=Jh,t.setCharacterSpacing=function(t){return Oo.of(Bo.SetCharacterSpacing,[Dh(t)])},t.setCharacterSqueeze=function(t){return Oo.of(Bo.SetTextHorizontalScaling,[Dh(t)])},t.setDashPattern=eu,t.setFillingCmykColor=Bu,t.setFillingColor=Ku,t.setFillingGrayscaleColor=zu,t.setFillingRgbColor=Ou,t.setFontAndSize=Fu,t.setGraphicsState=ou,t.setLineCap=ru,t.setLineHeight=Su,t.setLineJoin=function(t){return Oo.of(Bo.SetLineJoinStyle,[Dh(t)])},t.setLineWidth=lu,t.setStrokingCmykColor=Nu,t.setStrokingColor=Gu,t.setStrokingGrayscaleColor=Ru,t.setStrokingRgbColor=Du,t.setTextMatrix=Au,t.setTextRenderingMode=function(t){return Oo.of(Bo.SetTextRenderingMode,[Dh(t)])},t.setTextRise=function(t){return Oo.of(Bo.SetTextRise,[Dh(t)])},t.setWordSpacing=function(t){return Oo.of(Bo.SetWordSpacing,[Dh(t)])},t.showText=wu,t.singleQuote=kn,t.sizeInBytes=ut,t.skewDegrees=function(t,e){return tu(Ih(Bh(t)),Ih(Bh(e)))},t.skewRadians=tu,t.sortedUniq=W,t.square=function(t,e,n){return pu(t,e,n,n)},t.stroke=gu,t.sum=L,t.toCharCode=g,t.toCodePoint=v,t.toDegrees=Wh,t.toHexString=m,t.toHexStringOfMinLength=y,t.toRadians=Vh,t.toUint8Array=_,t.translate=Yh,t.typedArrayFor=j,t.utf16Decode=et,t.utf16Encode=Z,t.utf8Encode=function(t,e){void 0===e&&(e=!0);var n=[];e&&n.push(239,187,191);for(var r=0,i=t.length;r<i;){var o=t.codePointAt(r);if(o<128){var a=127&o;n.push(a),r+=1}else if(o<2048){a=o>>6&31|192;var s=63&o|128;n.push(a,s),r+=1}else if(o<65536){a=o>>12&15|224,s=o>>6&63|128;var l=63&o|128;n.push(a,s,l),r+=1}else{if(!(o<1114112))throw new Error("Invalid code point: 0x"+m(o));a=o>>18&7|240,s=o>>12&63|128,l=o>>6&63|128;var h=o>>0&63|128;n.push(a,s,l,h),r+=2}}return new Uint8Array(n)},t.values=yn,t.waitForTick=X,Object.defineProperty(t,"__esModule",{value:!0})}));
//# sourceMappingURL=pdf-lib.min.js.map

const readerLicenses={"PDF.js · Apache 2.0":"\n                                 Apache License\n                           Version 2.0, January 2004\n                        http://www.apache.org/licenses/\n\n   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION\n\n   1. Definitions.\n\n      \"License\" shall mean the terms and conditions for use, reproduction,\n      and distribution as defined by Sections 1 through 9 of this document.\n\n      \"Licensor\" shall mean the copyright owner or entity authorized by\n      the copyright owner that is granting the License.\n\n      \"Legal Entity\" shall mean the union of the acting entity and all\n      other entities that control, are controlled by, or are under common\n      control with that entity. For the purposes of this definition,\n      \"control\" means (i) the power, direct or indirect, to cause the\n      direction or management of such entity, whether by contract or\n      otherwise, or (ii) ownership of fifty percent (50%) or more of the\n      outstanding shares, or (iii) beneficial ownership of such entity.\n\n      \"You\" (or \"Your\") shall mean an individual or Legal Entity\n      exercising permissions granted by this License.\n\n      \"Source\" form shall mean the preferred form for making modifications,\n      including but not limited to software source code, documentation\n      source, and configuration files.\n\n      \"Object\" form shall mean any form resulting from mechanical\n      transformation or translation of a Source form, including but\n      not limited to compiled object code, generated documentation,\n      and conversions to other media types.\n\n      \"Work\" shall mean the work of authorship, whether in Source or\n      Object form, made available under the License, as indicated by a\n      copyright notice that is included in or attached to the work\n      (an example is provided in the Appendix below).\n\n      \"Derivative Works\" shall mean any work, whether in Source or Object\n      form, that is based on (or derived from) the Work and for which the\n      editorial revisions, annotations, elaborations, or other modifications\n      represent, as a whole, an original work of authorship. For the purposes\n      of this License, Derivative Works shall not include works that remain\n      separable from, or merely link (or bind by name) to the interfaces of,\n      the Work and Derivative Works thereof.\n\n      \"Contribution\" shall mean any work of authorship, including\n      the original version of the Work and any modifications or additions\n      to that Work or Derivative Works thereof, that is intentionally\n      submitted to Licensor for inclusion in the Work by the copyright owner\n      or by an individual or Legal Entity authorized to submit on behalf of\n      the copyright owner. For the purposes of this definition, \"submitted\"\n      means any form of electronic, verbal, or written communication sent\n      to the Licensor or its representatives, including but not limited to\n      communication on electronic mailing lists, source code control systems,\n      and issue tracking systems that are managed by, or on behalf of, the\n      Licensor for the purpose of discussing and improving the Work, but\n      excluding communication that is conspicuously marked or otherwise\n      designated in writing by the copyright owner as \"Not a Contribution.\"\n\n      \"Contributor\" shall mean Licensor and any individual or Legal Entity\n      on behalf of whom a Contribution has been received by Licensor and\n      subsequently incorporated within the Work.\n\n   2. Grant of Copyright License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      copyright license to reproduce, prepare Derivative Works of,\n      publicly display, publicly perform, sublicense, and distribute the\n      Work and such Derivative Works in Source or Object form.\n\n   3. Grant of Patent License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      (except as stated in this section) patent license to make, have made,\n      use, offer to sell, sell, import, and otherwise transfer the Work,\n      where such license applies only to those patent claims licensable\n      by such Contributor that are necessarily infringed by their\n      Contribution(s) alone or by combination of their Contribution(s)\n      with the Work to which such Contribution(s) was submitted. If You\n      institute patent litigation against any entity (including a\n      cross-claim or counterclaim in a lawsuit) alleging that the Work\n      or a Contribution incorporated within the Work constitutes direct\n      or contributory patent infringement, then any patent licenses\n      granted to You under this License for that Work shall terminate\n      as of the date such litigation is filed.\n\n   4. Redistribution. You may reproduce and distribute copies of the\n      Work or Derivative Works thereof in any medium, with or without\n      modifications, and in Source or Object form, provided that You\n      meet the following conditions:\n\n      (a) You must give any other recipients of the Work or\n          Derivative Works a copy of this License; and\n\n      (b) You must cause any modified files to carry prominent notices\n          stating that You changed the files; and\n\n      (c) You must retain, in the Source form of any Derivative Works\n          that You distribute, all copyright, patent, trademark, and\n          attribution notices from the Source form of the Work,\n          excluding those notices that do not pertain to any part of\n          the Derivative Works; and\n\n      (d) If the Work includes a \"NOTICE\" text file as part of its\n          distribution, then any Derivative Works that You distribute must\n          include a readable copy of the attribution notices contained\n          within such NOTICE file, excluding those notices that do not\n          pertain to any part of the Derivative Works, in at least one\n          of the following places: within a NOTICE text file distributed\n          as part of the Derivative Works; within the Source form or\n          documentation, if provided along with the Derivative Works; or,\n          within a display generated by the Derivative Works, if and\n          wherever such third-party notices normally appear. The contents\n          of the NOTICE file are for informational purposes only and\n          do not modify the License. You may add Your own attribution\n          notices within Derivative Works that You distribute, alongside\n          or as an addendum to the NOTICE text from the Work, provided\n          that such additional attribution notices cannot be construed\n          as modifying the License.\n\n      You may add Your own copyright statement to Your modifications and\n      may provide additional or different license terms and conditions\n      for use, reproduction, or distribution of Your modifications, or\n      for any such Derivative Works as a whole, provided Your use,\n      reproduction, and distribution of the Work otherwise complies with\n      the conditions stated in this License.\n\n   5. Submission of Contributions. Unless You explicitly state otherwise,\n      any Contribution intentionally submitted for inclusion in the Work\n      by You to the Licensor shall be under the terms and conditions of\n      this License, without any additional terms or conditions.\n      Notwithstanding the above, nothing herein shall supersede or modify\n      the terms of any separate license agreement you may have executed\n      with Licensor regarding such Contributions.\n\n   6. Trademarks. This License does not grant permission to use the trade\n      names, trademarks, service marks, or product names of the Licensor,\n      except as required for reasonable and customary use in describing the\n      origin of the Work and reproducing the content of the NOTICE file.\n\n   7. Disclaimer of Warranty. Unless required by applicable law or\n      agreed to in writing, Licensor provides the Work (and each\n      Contributor provides its Contributions) on an \"AS IS\" BASIS,\n      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or\n      implied, including, without limitation, any warranties or conditions\n      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A\n      PARTICULAR PURPOSE. You are solely responsible for determining the\n      appropriateness of using or redistributing the Work and assume any\n      risks associated with Your exercise of permissions under this License.\n\n   8. Limitation of Liability. In no event and under no legal theory,\n      whether in tort (including negligence), contract, or otherwise,\n      unless required by applicable law (such as deliberate and grossly\n      negligent acts) or agreed to in writing, shall any Contributor be\n      liable to You for damages, including any direct, indirect, special,\n      incidental, or consequential damages of any character arising as a\n      result of this License or out of the use or inability to use the\n      Work (including but not limited to damages for loss of goodwill,\n      work stoppage, computer failure or malfunction, or any and all\n      other commercial damages or losses), even if such Contributor\n      has been advised of the possibility of such damages.\n\n   9. Accepting Warranty or Additional Liability. While redistributing\n      the Work or Derivative Works thereof, You may choose to offer,\n      and charge a fee for, acceptance of support, warranty, indemnity,\n      or other liability obligations and/or rights consistent with this\n      License. However, in accepting such obligations, You may act only\n      on Your own behalf and on Your sole responsibility, not on behalf\n      of any other Contributor, and only if You agree to indemnify,\n      defend, and hold each Contributor harmless for any liability\n      incurred by, or claims asserted against, such Contributor by reason\n      of your accepting any such warranty or additional liability.\n\n   END OF TERMS AND CONDITIONS\n","pdf-lib · MIT":"MIT License\n\nCopyright (c) 2019 Andrew Dillon\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n","MuPDF.js · AGPL 3.0":"                    GNU AFFERO GENERAL PUBLIC LICENSE\n                       Version 3, 19 November 2007\n\n Copyright (C) 2007 Free Software Foundation, Inc. <http://fsf.org/>\n Everyone is permitted to copy and distribute verbatim copies\n of this license document, but changing it is not allowed.\n\n                            Preamble\n\n  The GNU Affero General Public License is a free, copyleft license for\nsoftware and other kinds of works, specifically designed to ensure\ncooperation with the community in the case of network server software.\n\n  The licenses for most software and other practical works are designed\nto take away your freedom to share and change the works.  By contrast,\nour General Public Licenses are intended to guarantee your freedom to\nshare and change all versions of a program--to make sure it remains free\nsoftware for all its users.\n\n  When we speak of free software, we are referring to freedom, not\nprice.  Our General Public Licenses are designed to make sure that you\nhave the freedom to distribute copies of free software (and charge for\nthem if you wish), that you receive source code or can get it if you\nwant it, that you can change the software or use pieces of it in new\nfree programs, and that you know you can do these things.\n\n  Developers that use our General Public Licenses protect your rights\nwith two steps: (1) assert copyright on the software, and (2) offer\nyou this License which gives you legal permission to copy, distribute\nand/or modify the software.\n\n  A secondary benefit of defending all users' freedom is that\nimprovements made in alternate versions of the program, if they\nreceive widespread use, become available for other developers to\nincorporate.  Many developers of free software are heartened and\nencouraged by the resulting cooperation.  However, in the case of\nsoftware used on network servers, this result may fail to come about.\nThe GNU General Public License permits making a modified version and\nletting the public access it on a server without ever releasing its\nsource code to the public.\n\n  The GNU Affero General Public License is designed specifically to\nensure that, in such cases, the modified source code becomes available\nto the community.  It requires the operator of a network server to\nprovide the source code of the modified version running there to the\nusers of that server.  Therefore, public use of a modified version, on\na publicly accessible server, gives the public access to the source\ncode of the modified version.\n\n  An older license, called the Affero General Public License and\npublished by Affero, was designed to accomplish similar goals.  This is\na different license, not a version of the Affero GPL, but Affero has\nreleased a new version of the Affero GPL which permits relicensing under\nthis license.\n\n  The precise terms and conditions for copying, distribution and\nmodification follow.\n\n                       TERMS AND CONDITIONS\n\n  0. Definitions.\n\n  \"This License\" refers to version 3 of the GNU Affero General Public License.\n\n  \"Copyright\" also means copyright-like laws that apply to other kinds of\nworks, such as semiconductor masks.\n\n  \"The Program\" refers to any copyrightable work licensed under this\nLicense.  Each licensee is addressed as \"you\".  \"Licensees\" and\n\"recipients\" may be individuals or organizations.\n\n  To \"modify\" a work means to copy from or adapt all or part of the work\nin a fashion requiring copyright permission, other than the making of an\nexact copy.  The resulting work is called a \"modified version\" of the\nearlier work or a work \"based on\" the earlier work.\n\n  A \"covered work\" means either the unmodified Program or a work based\non the Program.\n\n  To \"propagate\" a work means to do anything with it that, without\npermission, would make you directly or secondarily liable for\ninfringement under applicable copyright law, except executing it on a\ncomputer or modifying a private copy.  Propagation includes copying,\ndistribution (with or without modification), making available to the\npublic, and in some countries other activities as well.\n\n  To \"convey\" a work means any kind of propagation that enables other\nparties to make or receive copies.  Mere interaction with a user through\na computer network, with no transfer of a copy, is not conveying.\n\n  An interactive user interface displays \"Appropriate Legal Notices\"\nto the extent that it includes a convenient and prominently visible\nfeature that (1) displays an appropriate copyright notice, and (2)\ntells the user that there is no warranty for the work (except to the\nextent that warranties are provided), that licensees may convey the\nwork under this License, and how to view a copy of this License.  If\nthe interface presents a list of user commands or options, such as a\nmenu, a prominent item in the list meets this criterion.\n\n  1. Source Code.\n\n  The \"source code\" for a work means the preferred form of the work\nfor making modifications to it.  \"Object code\" means any non-source\nform of a work.\n\n  A \"Standard Interface\" means an interface that either is an official\nstandard defined by a recognized standards body, or, in the case of\ninterfaces specified for a particular programming language, one that\nis widely used among developers working in that language.\n\n  The \"System Libraries\" of an executable work include anything, other\nthan the work as a whole, that (a) is included in the normal form of\npackaging a Major Component, but which is not part of that Major\nComponent, and (b) serves only to enable use of the work with that\nMajor Component, or to implement a Standard Interface for which an\nimplementation is available to the public in source code form.  A\n\"Major Component\", in this context, means a major essential component\n(kernel, window system, and so on) of the specific operating system\n(if any) on which the executable work runs, or a compiler used to\nproduce the work, or an object code interpreter used to run it.\n\n  The \"Corresponding Source\" for a work in object code form means all\nthe source code needed to generate, install, and (for an executable\nwork) run the object code and to modify the work, including scripts to\ncontrol those activities.  However, it does not include the work's\nSystem Libraries, or general-purpose tools or generally available free\nprograms which are used unmodified in performing those activities but\nwhich are not part of the work.  For example, Corresponding Source\nincludes interface definition files associated with source files for\nthe work, and the source code for shared libraries and dynamically\nlinked subprograms that the work is specifically designed to require,\nsuch as by intimate data communication or control flow between those\nsubprograms and other parts of the work.\n\n  The Corresponding Source need not include anything that users\ncan regenerate automatically from other parts of the Corresponding\nSource.\n\n  The Corresponding Source for a work in source code form is that\nsame work.\n\n  2. Basic Permissions.\n\n  All rights granted under this License are granted for the term of\ncopyright on the Program, and are irrevocable provided the stated\nconditions are met.  This License explicitly affirms your unlimited\npermission to run the unmodified Program.  The output from running a\ncovered work is covered by this License only if the output, given its\ncontent, constitutes a covered work.  This License acknowledges your\nrights of fair use or other equivalent, as provided by copyright law.\n\n  You may make, run and propagate covered works that you do not\nconvey, without conditions so long as your license otherwise remains\nin force.  You may convey covered works to others for the sole purpose\nof having them make modifications exclusively for you, or provide you\nwith facilities for running those works, provided that you comply with\nthe terms of this License in conveying all material for which you do\nnot control copyright.  Those thus making or running the covered works\nfor you must do so exclusively on your behalf, under your direction\nand control, on terms that prohibit them from making any copies of\nyour copyrighted material outside their relationship with you.\n\n  Conveying under any other circumstances is permitted solely under\nthe conditions stated below.  Sublicensing is not allowed; section 10\nmakes it unnecessary.\n\n  3. Protecting Users' Legal Rights From Anti-Circumvention Law.\n\n  No covered work shall be deemed part of an effective technological\nmeasure under any applicable law fulfilling obligations under article\n11 of the WIPO copyright treaty adopted on 20 December 1996, or\nsimilar laws prohibiting or restricting circumvention of such\nmeasures.\n\n  When you convey a covered work, you waive any legal power to forbid\ncircumvention of technological measures to the extent such circumvention\nis effected by exercising rights under this License with respect to\nthe covered work, and you disclaim any intention to limit operation or\nmodification of the work as a means of enforcing, against the work's\nusers, your or third parties' legal rights to forbid circumvention of\ntechnological measures.\n\n  4. Conveying Verbatim Copies.\n\n  You may convey verbatim copies of the Program's source code as you\nreceive it, in any medium, provided that you conspicuously and\nappropriately publish on each copy an appropriate copyright notice;\nkeep intact all notices stating that this License and any\nnon-permissive terms added in accord with section 7 apply to the code;\nkeep intact all notices of the absence of any warranty; and give all\nrecipients a copy of this License along with the Program.\n\n  You may charge any price or no price for each copy that you convey,\nand you may offer support or warranty protection for a fee.\n\n  5. Conveying Modified Source Versions.\n\n  You may convey a work based on the Program, or the modifications to\nproduce it from the Program, in the form of source code under the\nterms of section 4, provided that you also meet all of these conditions:\n\n    a) The work must carry prominent notices stating that you modified\n    it, and giving a relevant date.\n\n    b) The work must carry prominent notices stating that it is\n    released under this License and any conditions added under section\n    7.  This requirement modifies the requirement in section 4 to\n    \"keep intact all notices\".\n\n    c) You must license the entire work, as a whole, under this\n    License to anyone who comes into possession of a copy.  This\n    License will therefore apply, along with any applicable section 7\n    additional terms, to the whole of the work, and all its parts,\n    regardless of how they are packaged.  This License gives no\n    permission to license the work in any other way, but it does not\n    invalidate such permission if you have separately received it.\n\n    d) If the work has interactive user interfaces, each must display\n    Appropriate Legal Notices; however, if the Program has interactive\n    interfaces that do not display Appropriate Legal Notices, your\n    work need not make them do so.\n\n  A compilation of a covered work with other separate and independent\nworks, which are not by their nature extensions of the covered work,\nand which are not combined with it such as to form a larger program,\nin or on a volume of a storage or distribution medium, is called an\n\"aggregate\" if the compilation and its resulting copyright are not\nused to limit the access or legal rights of the compilation's users\nbeyond what the individual works permit.  Inclusion of a covered work\nin an aggregate does not cause this License to apply to the other\nparts of the aggregate.\n\n  6. Conveying Non-Source Forms.\n\n  You may convey a covered work in object code form under the terms\nof sections 4 and 5, provided that you also convey the\nmachine-readable Corresponding Source under the terms of this License,\nin one of these ways:\n\n    a) Convey the object code in, or embodied in, a physical product\n    (including a physical distribution medium), accompanied by the\n    Corresponding Source fixed on a durable physical medium\n    customarily used for software interchange.\n\n    b) Convey the object code in, or embodied in, a physical product\n    (including a physical distribution medium), accompanied by a\n    written offer, valid for at least three years and valid for as\n    long as you offer spare parts or customer support for that product\n    model, to give anyone who possesses the object code either (1) a\n    copy of the Corresponding Source for all the software in the\n    product that is covered by this License, on a durable physical\n    medium customarily used for software interchange, for a price no\n    more than your reasonable cost of physically performing this\n    conveying of source, or (2) access to copy the\n    Corresponding Source from a network server at no charge.\n\n    c) Convey individual copies of the object code with a copy of the\n    written offer to provide the Corresponding Source.  This\n    alternative is allowed only occasionally and noncommercially, and\n    only if you received the object code with such an offer, in accord\n    with subsection 6b.\n\n    d) Convey the object code by offering access from a designated\n    place (gratis or for a charge), and offer equivalent access to the\n    Corresponding Source in the same way through the same place at no\n    further charge.  You need not require recipients to copy the\n    Corresponding Source along with the object code.  If the place to\n    copy the object code is a network server, the Corresponding Source\n    may be on a different server (operated by you or a third party)\n    that supports equivalent copying facilities, provided you maintain\n    clear directions next to the object code saying where to find the\n    Corresponding Source.  Regardless of what server hosts the\n    Corresponding Source, you remain obligated to ensure that it is\n    available for as long as needed to satisfy these requirements.\n\n    e) Convey the object code using peer-to-peer transmission, provided\n    you inform other peers where the object code and Corresponding\n    Source of the work are being offered to the general public at no\n    charge under subsection 6d.\n\n  A separable portion of the object code, whose source code is excluded\nfrom the Corresponding Source as a System Library, need not be\nincluded in conveying the object code work.\n\n  A \"User Product\" is either (1) a \"consumer product\", which means any\ntangible personal property which is normally used for personal, family,\nor household purposes, or (2) anything designed or sold for incorporation\ninto a dwelling.  In determining whether a product is a consumer product,\ndoubtful cases shall be resolved in favor of coverage.  For a particular\nproduct received by a particular user, \"normally used\" refers to a\ntypical or common use of that class of product, regardless of the status\nof the particular user or of the way in which the particular user\nactually uses, or expects or is expected to use, the product.  A product\nis a consumer product regardless of whether the product has substantial\ncommercial, industrial or non-consumer uses, unless such uses represent\nthe only significant mode of use of the product.\n\n  \"Installation Information\" for a User Product means any methods,\nprocedures, authorization keys, or other information required to install\nand execute modified versions of a covered work in that User Product from\na modified version of its Corresponding Source.  The information must\nsuffice to ensure that the continued functioning of the modified object\ncode is in no case prevented or interfered with solely because\nmodification has been made.\n\n  If you convey an object code work under this section in, or with, or\nspecifically for use in, a User Product, and the conveying occurs as\npart of a transaction in which the right of possession and use of the\nUser Product is transferred to the recipient in perpetuity or for a\nfixed term (regardless of how the transaction is characterized), the\nCorresponding Source conveyed under this section must be accompanied\nby the Installation Information.  But this requirement does not apply\nif neither you nor any third party retains the ability to install\nmodified object code on the User Product (for example, the work has\nbeen installed in ROM).\n\n  The requirement to provide Installation Information does not include a\nrequirement to continue to provide support service, warranty, or updates\nfor a work that has been modified or installed by the recipient, or for\nthe User Product in which it has been modified or installed.  Access to a\nnetwork may be denied when the modification itself materially and\nadversely affects the operation of the network or violates the rules and\nprotocols for communication across the network.\n\n  Corresponding Source conveyed, and Installation Information provided,\nin accord with this section must be in a format that is publicly\ndocumented (and with an implementation available to the public in\nsource code form), and must require no special password or key for\nunpacking, reading or copying.\n\n  7. Additional Terms.\n\n  \"Additional permissions\" are terms that supplement the terms of this\nLicense by making exceptions from one or more of its conditions.\nAdditional permissions that are applicable to the entire Program shall\nbe treated as though they were included in this License, to the extent\nthat they are valid under applicable law.  If additional permissions\napply only to part of the Program, that part may be used separately\nunder those permissions, but the entire Program remains governed by\nthis License without regard to the additional permissions.\n\n  When you convey a copy of a covered work, you may at your option\nremove any additional permissions from that copy, or from any part of\nit.  (Additional permissions may be written to require their own\nremoval in certain cases when you modify the work.)  You may place\nadditional permissions on material, added by you to a covered work,\nfor which you have or can give appropriate copyright permission.\n\n  Notwithstanding any other provision of this License, for material you\nadd to a covered work, you may (if authorized by the copyright holders of\nthat material) supplement the terms of this License with terms:\n\n    a) Disclaiming warranty or limiting liability differently from the\n    terms of sections 15 and 16 of this License; or\n\n    b) Requiring preservation of specified reasonable legal notices or\n    author attributions in that material or in the Appropriate Legal\n    Notices displayed by works containing it; or\n\n    c) Prohibiting misrepresentation of the origin of that material, or\n    requiring that modified versions of such material be marked in\n    reasonable ways as different from the original version; or\n\n    d) Limiting the use for publicity purposes of names of licensors or\n    authors of the material; or\n\n    e) Declining to grant rights under trademark law for use of some\n    trade names, trademarks, or service marks; or\n\n    f) Requiring indemnification of licensors and authors of that\n    material by anyone who conveys the material (or modified versions of\n    it) with contractual assumptions of liability to the recipient, for\n    any liability that these contractual assumptions directly impose on\n    those licensors and authors.\n\n  All other non-permissive additional terms are considered \"further\nrestrictions\" within the meaning of section 10.  If the Program as you\nreceived it, or any part of it, contains a notice stating that it is\ngoverned by this License along with a term that is a further\nrestriction, you may remove that term.  If a license document contains\na further restriction but permits relicensing or conveying under this\nLicense, you may add to a covered work material governed by the terms\nof that license document, provided that the further restriction does\nnot survive such relicensing or conveying.\n\n  If you add terms to a covered work in accord with this section, you\nmust place, in the relevant source files, a statement of the\nadditional terms that apply to those files, or a notice indicating\nwhere to find the applicable terms.\n\n  Additional terms, permissive or non-permissive, may be stated in the\nform of a separately written license, or stated as exceptions;\nthe above requirements apply either way.\n\n  8. Termination.\n\n  You may not propagate or modify a covered work except as expressly\nprovided under this License.  Any attempt otherwise to propagate or\nmodify it is void, and will automatically terminate your rights under\nthis License (including any patent licenses granted under the third\nparagraph of section 11).\n\n  However, if you cease all violation of this License, then your\nlicense from a particular copyright holder is reinstated (a)\nprovisionally, unless and until the copyright holder explicitly and\nfinally terminates your license, and (b) permanently, if the copyright\nholder fails to notify you of the violation by some reasonable means\nprior to 60 days after the cessation.\n\n  Moreover, your license from a particular copyright holder is\nreinstated permanently if the copyright holder notifies you of the\nviolation by some reasonable means, this is the first time you have\nreceived notice of violation of this License (for any work) from that\ncopyright holder, and you cure the violation prior to 30 days after\nyour receipt of the notice.\n\n  Termination of your rights under this section does not terminate the\nlicenses of parties who have received copies or rights from you under\nthis License.  If your rights have been terminated and not permanently\nreinstated, you do not qualify to receive new licenses for the same\nmaterial under section 10.\n\n  9. Acceptance Not Required for Having Copies.\n\n  You are not required to accept this License in order to receive or\nrun a copy of the Program.  Ancillary propagation of a covered work\noccurring solely as a consequence of using peer-to-peer transmission\nto receive a copy likewise does not require acceptance.  However,\nnothing other than this License grants you permission to propagate or\nmodify any covered work.  These actions infringe copyright if you do\nnot accept this License.  Therefore, by modifying or propagating a\ncovered work, you indicate your acceptance of this License to do so.\n\n  10. Automatic Licensing of Downstream Recipients.\n\n  Each time you convey a covered work, the recipient automatically\nreceives a license from the original licensors, to run, modify and\npropagate that work, subject to this License.  You are not responsible\nfor enforcing compliance by third parties with this License.\n\n  An \"entity transaction\" is a transaction transferring control of an\norganization, or substantially all assets of one, or subdividing an\norganization, or merging organizations.  If propagation of a covered\nwork results from an entity transaction, each party to that\ntransaction who receives a copy of the work also receives whatever\nlicenses to the work the party's predecessor in interest had or could\ngive under the previous paragraph, plus a right to possession of the\nCorresponding Source of the work from the predecessor in interest, if\nthe predecessor has it or can get it with reasonable efforts.\n\n  You may not impose any further restrictions on the exercise of the\nrights granted or affirmed under this License.  For example, you may\nnot impose a license fee, royalty, or other charge for exercise of\nrights granted under this License, and you may not initiate litigation\n(including a cross-claim or counterclaim in a lawsuit) alleging that\nany patent claim is infringed by making, using, selling, offering for\nsale, or importing the Program or any portion of it.\n\n  11. Patents.\n\n  A \"contributor\" is a copyright holder who authorizes use under this\nLicense of the Program or a work on which the Program is based.  The\nwork thus licensed is called the contributor's \"contributor version\".\n\n  A contributor's \"essential patent claims\" are all patent claims\nowned or controlled by the contributor, whether already acquired or\nhereafter acquired, that would be infringed by some manner, permitted\nby this License, of making, using, or selling its contributor version,\nbut do not include claims that would be infringed only as a\nconsequence of further modification of the contributor version.  For\npurposes of this definition, \"control\" includes the right to grant\npatent sublicenses in a manner consistent with the requirements of\nthis License.\n\n  Each contributor grants you a non-exclusive, worldwide, royalty-free\npatent license under the contributor's essential patent claims, to\nmake, use, sell, offer for sale, import and otherwise run, modify and\npropagate the contents of its contributor version.\n\n  In the following three paragraphs, a \"patent license\" is any express\nagreement or commitment, however denominated, not to enforce a patent\n(such as an express permission to practice a patent or covenant not to\nsue for patent infringement).  To \"grant\" such a patent license to a\nparty means to make such an agreement or commitment not to enforce a\npatent against the party.\n\n  If you convey a covered work, knowingly relying on a patent license,\nand the Corresponding Source of the work is not available for anyone\nto copy, free of charge and under the terms of this License, through a\npublicly available network server or other readily accessible means,\nthen you must either (1) cause the Corresponding Source to be so\navailable, or (2) arrange to deprive yourself of the benefit of the\npatent license for this particular work, or (3) arrange, in a manner\nconsistent with the requirements of this License, to extend the patent\nlicense to downstream recipients.  \"Knowingly relying\" means you have\nactual knowledge that, but for the patent license, your conveying the\ncovered work in a country, or your recipient's use of the covered work\nin a country, would infringe one or more identifiable patents in that\ncountry that you have reason to believe are valid.\n\n  If, pursuant to or in connection with a single transaction or\narrangement, you convey, or propagate by procuring conveyance of, a\ncovered work, and grant a patent license to some of the parties\nreceiving the covered work authorizing them to use, propagate, modify\nor convey a specific copy of the covered work, then the patent license\nyou grant is automatically extended to all recipients of the covered\nwork and works based on it.\n\n  A patent license is \"discriminatory\" if it does not include within\nthe scope of its coverage, prohibits the exercise of, or is\nconditioned on the non-exercise of one or more of the rights that are\nspecifically granted under this License.  You may not convey a covered\nwork if you are a party to an arrangement with a third party that is\nin the business of distributing software, under which you make payment\nto the third party based on the extent of your activity of conveying\nthe work, and under which the third party grants, to any of the\nparties who would receive the covered work from you, a discriminatory\npatent license (a) in connection with copies of the covered work\nconveyed by you (or copies made from those copies), or (b) primarily\nfor and in connection with specific products or compilations that\ncontain the covered work, unless you entered into that arrangement,\nor that patent license was granted, prior to 28 March 2007.\n\n  Nothing in this License shall be construed as excluding or limiting\nany implied license or other defenses to infringement that may\notherwise be available to you under applicable patent law.\n\n  12. No Surrender of Others' Freedom.\n\n  If conditions are imposed on you (whether by court order, agreement or\notherwise) that contradict the conditions of this License, they do not\nexcuse you from the conditions of this License.  If you cannot convey a\ncovered work so as to satisfy simultaneously your obligations under this\nLicense and any other pertinent obligations, then as a consequence you may\nnot convey it at all.  For example, if you agree to terms that obligate you\nto collect a royalty for further conveying from those to whom you convey\nthe Program, the only way you could satisfy both those terms and this\nLicense would be to refrain entirely from conveying the Program.\n\n  13. Remote Network Interaction; Use with the GNU General Public License.\n\n  Notwithstanding any other provision of this License, if you modify the\nProgram, your modified version must prominently offer all users\ninteracting with it remotely through a computer network (if your version\nsupports such interaction) an opportunity to receive the Corresponding\nSource of your version by providing access to the Corresponding Source\nfrom a network server at no charge, through some standard or customary\nmeans of facilitating copying of software.  This Corresponding Source\nshall include the Corresponding Source for any work covered by version 3\nof the GNU General Public License that is incorporated pursuant to the\nfollowing paragraph.\n\n  Notwithstanding any other provision of this License, you have\npermission to link or combine any covered work with a work licensed\nunder version 3 of the GNU General Public License into a single\ncombined work, and to convey the resulting work.  The terms of this\nLicense will continue to apply to the part which is the covered work,\nbut the work with which it is combined will remain governed by version\n3 of the GNU General Public License.\n\n  14. Revised Versions of this License.\n\n  The Free Software Foundation may publish revised and/or new versions of\nthe GNU Affero General Public License from time to time.  Such new versions\nwill be similar in spirit to the present version, but may differ in detail to\naddress new problems or concerns.\n\n  Each version is given a distinguishing version number.  If the\nProgram specifies that a certain numbered version of the GNU Affero General\nPublic License \"or any later version\" applies to it, you have the\noption of following the terms and conditions either of that numbered\nversion or of any later version published by the Free Software\nFoundation.  If the Program does not specify a version number of the\nGNU Affero General Public License, you may choose any version ever published\nby the Free Software Foundation.\n\n  If the Program specifies that a proxy can decide which future\nversions of the GNU Affero General Public License can be used, that proxy's\npublic statement of acceptance of a version permanently authorizes you\nto choose that version for the Program.\n\n  Later license versions may give you additional or different\npermissions.  However, no additional obligations are imposed on any\nauthor or copyright holder as a result of your choosing to follow a\nlater version.\n\n  15. Disclaimer of Warranty.\n\n  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY\nAPPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT\nHOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM \"AS IS\" WITHOUT WARRANTY\nOF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,\nTHE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR\nPURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM\nIS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF\nALL NECESSARY SERVICING, REPAIR OR CORRECTION.\n\n  16. Limitation of Liability.\n\n  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING\nWILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS\nTHE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY\nGENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE\nUSE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF\nDATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD\nPARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),\nEVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF\nSUCH DAMAGES.\n\n  17. Interpretation of Sections 15 and 16.\n\n  If the disclaimer of warranty and limitation of liability provided\nabove cannot be given local legal effect according to their terms,\nreviewing courts shall apply local law that most closely approximates\nan absolute waiver of all civil liability in connection with the\nProgram, unless a warranty or assumption of liability accompanies a\ncopy of the Program in return for a fee.\n\n                     END OF TERMS AND CONDITIONS\n\n            How to Apply These Terms to Your New Programs\n\n  If you develop a new program, and you want it to be of the greatest\npossible use to the public, the best way to achieve this is to make it\nfree software which everyone can redistribute and change under these terms.\n\n  To do so, attach the following notices to the program.  It is safest\nto attach them to the start of each source file to most effectively\nstate the exclusion of warranty; and each file should have at least\nthe \"copyright\" line and a pointer to where the full notice is found.\n\n    <one line to give the program's name and a brief idea of what it does.>\n    Copyright (C) <year>  <name of author>\n\n    This program is free software: you can redistribute it and/or modify\n    it under the terms of the GNU Affero General Public License as published by\n    the Free Software Foundation, either version 3 of the License, or\n    (at your option) any later version.\n\n    This program is distributed in the hope that it will be useful,\n    but WITHOUT ANY WARRANTY; without even the implied warranty of\n    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the\n    GNU Affero General Public License for more details.\n\n    You should have received a copy of the GNU Affero General Public License\n    along with this program.  If not, see <http://www.gnu.org/licenses/>.\n\nAlso add information on how to contact you by electronic and paper mail.\n\n  If your software can interact with users remotely through a computer\nnetwork, you should also make sure that it provides a way for users to\nget its source.  For example, if your program is a web application, its\ninterface could display a \"Source\" link that leads users to an archive\nof the code.  There are many ways you could offer source, and different\nsolutions will be better for different programs; see section 13 for the\nspecific requirements.\n\n  You should also get your employer (if you work as a programmer) or school,\nif any, to sign a \"copyright disclaimer\" for the program, if necessary.\nFor more information on this, and how to apply and follow the GNU AGPL, see\n<http://www.gnu.org/licenses/>.\n"};
import * as pdf from './vendor/pdf.min.mjs'
pdf.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdf.worker.min.mjs',import.meta.url).href
const $=s=>document.querySelector(s), books=new Map(),lists=new Map(),folderColors=new Map(),uuid=()=>crypto.randomUUID()
let task,seq=0,active='',current,doc,page=1,scale=1,marker=false,renderId=0,timer,poll,loading=false
const el=(tag,text,fn)=>{const n=document.createElement(tag);n.textContent=text;if(fn)n.onclick=fn;return n}
const button=(t,f)=>el('button',t,f)
function toast(t){$('#toast').hidden=false;$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,3800)}
window.onunhandledrejection=e=>toast(e.reason.message||'Could not save changes')
const ipadUI=document.documentElement.hasAttribute('data-ipad')
const desktopUI=!!window.lumos&&!ipadUI,wideTabs=desktopUI||ipadUI
const parents=new Map()
const androidUI=desktopUI||ipadUI||!!window.LumosAndroid||/Android/i.test(navigator.userAgent)
if(wideTabs)document.documentElement.classList.add('wideTabs')
if(desktopUI)document.documentElement.classList.add('desktopUI')
if(androidUI)document.documentElement.classList.add('androidReader')
const installed=Boolean(window.LumosAndroid||window.lumos)
async function api(path,body){
 if(installed)return localApi(path,body)
 const r=await fetch('/api/'+path,{method:body===undefined?'GET':'POST',body,headers:{'X-Swopno':'1'}})
 if(r.status===401){clearInterval(poll);$('#login').hidden=false;$('#library').hidden=$('#reader').hidden=true;$('dialog').close()}
 if(!r.ok)throw Error(await r.json())
 return r.headers.get('content-type')==='application/pdf'?r.arrayBuffer():r.json()
}
const hiddenBooks=new Map()
function apply(e){
 const b=books.get(e.id)||hiddenBooks.get(e.id)
 if(b&&['highlight','note','erase','meta'].includes(e.type))b.modified=Math.max(b.modified||0,e.modified||0)
 switch(e.type){
 case 'skip':break
 case 'visibility':
  if(b){
   if(e.hidden){books.delete(e.id);hiddenBooks.set(e.id,b)}
   else{hiddenBooks.delete(e.id);books.set(e.id,b)}
  }
  break
 case 'discard':books.delete(e.id);hiddenBooks.delete(e.id);break
 case 'meta':if(b){b.tags=Array.isArray(e.tags)?e.tags.filter(t=>typeof t==='string'):[];b.favorite=!!e.favorite}break
 case 'book':if(b){hiddenBooks.delete(e.id);books.set(e.id,b);break;}books.set(e.id,{...e,page:1,lists:new Set(),marks:new Map(),pdfOriginal:new Map(),pdfErased:new Set()});break
 case 'list':if(/^#[0-9a-f]{6}$/i.test(e.folderColor))folderColors.set(e.id,e.folderColor);lists.set(e.id,e.title);parents.set(e.id,e.parent||'');break
 case 'member':if(!b)break;if(e.on)b.lists.add(e.list);else b.lists.delete(e.list);break
 case 'page':if(!b)break;b.page=e.page;break
 case 'erase':if(!b)break;if(e.mark?.startsWith(pdfMarkPrefix)&&e.mark.length===36&&!e.mark.includes('-'))b.pdfErased.add(e.mark);b.marks.delete(e.mark);break
 default:if(b){b.pdfErased.delete(e.mark);b.marks.set(e.mark,e)}
 }}
async function sync(){
 const epoch=installed?spaceEpoch:0
 const events=await api('events?after='+seq)
 if(installed&&epoch!==spaceEpoch)return
 let changed=false
 for(const row of events)if(row.seq>seq){const event=JSON.parse(row.payload);if(event._stamp?.[0]>1000000000000&&books.has(event.id))books.get(event.id).modified=Math.max(books.get(event.id).modified||0,event.type==="page"?0:event._stamp[0]);delete event._stamp;apply(event);seq=row.seq;changed=true}
 $('#status').textContent=installed?'● On device':'● Connected'
 if(changed){if(!current)draw();if(!collectionMenu.hidden)listCollections();if(current){await applyNative(opened.get(current.id));if(current){overlay();refreshDock?.()}}}
}
async function start(){
 try{await sync()}catch(e){if($('#login').hidden)toast(installed?'Could not open local library. '+e.message:'Cannot reach the library. Reload to retry.');return}
 $('#login').hidden=true;$('#library').hidden=false;draw()
 clearInterval(poll);poll=setInterval(()=>sync().catch(()=>$('#status').textContent='Disconnected'),3000)
}
$('#signin').onsubmit=async e=>{e.preventDefault();await api('login',$('#key').value.trim());$('#key').value='';await start()}
$('#logout').onclick=async()=>{await api('logout','');location.reload()}
let expandedLibrary=false
function draw(){
 document.getElementById('recentSection')?.remove()
 librarySections()
 const nav=$('#lists'),grid=$('#grid'),title=favoritesOnly?'Favorites':lists.get(active)||'All PDFs'
 nav.replaceChildren();grid.replaceChildren()
 const homeButton=button('Library',()=>{
  favoritesOnly=false;active='';expandedLibrary=false;$('#search').value='';draw()
  $('#library article').scrollIntoView({block:'start'})
 })
 homeButton.classList.toggle('on',!active&&!favoritesOnly);nav.append(homeButton)
 libraryExtras(nav)
 $('#title').textContent=title
 const home=!active&&!favoritesOnly&&!$('#search').value
 if(!home)expandedLibrary=false
 const results=[...books.values()].reverse().filter(b=>(!active||[...b.lists].some(id=>includesList(id,active)))&&(!favoritesOnly||b.favorite)&&[b.title,...b.tags||[]].join(' ').toLowerCase().includes($('#search').value.trim().toLowerCase()))
 $('#count').textContent=results.length+' PDF'+(results.length===1?'':'s')
 if(!results.length){const empty=el('section','');empty.id='empty'
 empty.append(el('h2',$('#search').value?'No matching PDFs':active?'Build this collection':'Start your library'),el('p',$('#search').value?'Try a different title.':active?'Open Library and choose Add to collection beside a PDF, or add a new file here.':'Add a PDF, then organize it into as many collections as you like.'))
 if(!$('#search').value)empty.append(button('Choose PDFs',()=>$('#add').click()))
 grid.append(empty)}
 renderGallery(home,results.length)
 for(const b of home&&!expandedLibrary?results.slice(0,5):results){
 const card=el('div',''),cover=button('',()=>openBook(b));cover.className='cover'
 cover.style.setProperty('--h',parseInt(b.id.slice(0,4),16)%360)
 cover.append(el('small','PDF'),el('b',b.title),el('small','PAGE '+b.page))
 if(active)queueCover(cover,b)
 if(b.modified)cover.title='Last modified '+new Date(b.modified).toLocaleString()
 const bottom=el('header','')
 if(active){
  const id=active
  const add=button('+',()=>organize(b)),minus=button('−',()=>removeMembership(b,id))
  add.title=add.ariaLabel='Add to collection'
  minus.title=minus.ariaLabel='Remove from collection'
  bottom.className='membership';bottom.append(add,minus)
 }else bottom.append(button('Add to collection',()=>organize(b)))
 card.append(cover,bottom);grid.append(card);decorateBook(b,cover,card)}
}
$('#search').oninput=()=>{favoritesOnly=false;active='';draw()}
function modal(title){$('#heading').textContent=title;$('#body').replaceChildren();$('#body').scrollTop=0;$('dialog').showModal();return $('#body')}
$('#close').onclick=()=>$('dialog').close()
function promptText(title,max,fn){
 const box=modal(title),field=el(max>100?'textarea':'input','');field.maxLength=max;field.placeholder=title
 const ok=button('Save',async()=>{if(!field.value.trim())return;ok.disabled=true;try{await fn(field.value.trim());$('dialog').close()}finally{ok.disabled=false}})
 ok.className='primary';box.append(field,ok);field.focus()
 if(max<100)field.onkeydown=e=>{if(e.key==='Enter')ok.click()}
}
function newList(b,parent=''){promptText('New collection',80,async title=>{
 const id=uuid();await save({type:'list',id,title,parent})
 if(b)await save({type:'member',id:b.id,list:id,on:true});else{favoritesOnly=false;active=id;$('#search').value='';draw()}
})}
$('#newlist').onclick=()=>newList()
async function removeMembership(b,id){
 const direct=b.lists.has(id)
 const listIds=direct?[id]:[...b.lists].filter(child=>includesList(child,id))
 if(!direct&&!confirm('This PDF is in '+listIds.map(collectionPath).join(', ')+'. Remove it from those subcollections? The PDF will stay in your library.'))return
 for(const list of listIds)await save({type:'member',id:b.id,list,on:false})
 if(direct&&[...b.lists].some(child=>includesList(child,id)))toast('Removed here. This PDF is also in a subcollection.')
}
function organize(b){
 const box=modal('Manage collections')
 for(const [list,t] of lists){
 const input=el('input','');input.type='checkbox';input.checked=b.lists.has(list)
 input.onchange=async()=>{input.disabled=true;try{await save({type:'member',id:b.id,list,on:input.checked})}finally{input.checked=b.lists.has(list);input.disabled=false}}
 const label=el('label','');label.append(input,document.createTextNode(collectionPath(list)));box.append(label)}
 box.append(button('＋ New collection',()=>newList(b)))
}
const browserSources=new Map(),pickedFiles=new WeakMap()
const pdfTypes=[{description:'PDF',accept:{'application/pdf':['.pdf']}}]
$('#add').onclick=async()=>{
 if((installed&&!ipadUI)||!window.showOpenFilePicker)return $('#files').click()
 try{
 const handles=await showOpenFilePicker({types:pdfTypes,multiple:true})
 const files=await Promise.all(handles.map(async handle=>{const file=await handle.getFile();pickedFiles.set(file,handle);return file}))
 await $('#files').onchange({target:{files}})
 }catch(e){if(e.name!=='AbortError')toast(e.message)}
}
// Persist only explicit browser file handles. PDF bytes and edits remain separate.
async function sourceRecord(id,value){
 const db=await new Promise((resolve,reject)=>{
  const r=indexedDB.open('LumosFileLinks',1)
  r.onupgradeneeded=()=>r.result.createObjectStore('sources')
  r.onerror=()=>reject(r.error);r.onsuccess=()=>resolve(r.result)
 })
 try{return await new Promise((resolve,reject)=>{
  const tx=db.transaction('sources',value!==undefined?'readwrite':'readonly'),store=tx.objectStore('sources')
  const r=value===null?store.delete(id):value?store.put(value,id):store.get(id)
  tx.oncomplete=()=>resolve(r.result);tx.onabort=()=>reject(tx.error)
 })}finally{db.close()}
}
async function rememberSource(id,source){
 browserSources.set(id,source)
 await sourceRecord(id,source).catch(()=>{})
}
async function linkedSource(id){
 if(!browserSources.has(id)&&window.showOpenFilePicker){
  const source=await sourceRecord(id).catch(()=>null)
  if(source)browserSources.set(id,source)
 }
 return browserSources.get(id)
}
async function browserSave(book,data,asCopy){
 if(asCopy&&!window.showSaveFilePicker){
 download(data,book.title+' - copy')
 return false
 }
 const source=await linkedSource(book.id)
 if(!asCopy&&!source)return 'library'
 const handle=asCopy?await showSaveFilePicker({types:pdfTypes,suggestedName:book.title+' - copy.pdf'}):source.handle
 const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
 if(!asCopy&&await hash(await (await handle.getFile()).arrayBuffer())!==(source?.hash||book.id))throw Error('Original changed. Use Save As.')
 if(asCopy&&source&&await handle.isSameEntry(source.handle))throw Error('Choose a different name.')
 const writer=await handle.createWritable()
 try{await writer.write(data);await writer.close()}catch(e){await writer.abort().catch(()=>{});throw e}
 if(!asCopy)await rememberSource(book.id,{...source,handle,hash:await hash(data)})
 return true
}
const options=data=>({data,cMapUrl:'./vendor/cmaps/',cMapPacked:true,standardFontDataUrl:'./vendor/standard_fonts/',wasmUrl:'./vendor/wasm/',iccUrl:'./vendor/iccs/',isEvalSupported:false})
$('#files').onchange=async e=>{
 const files=[...e.target.files],list=active;e.target.value='';$('#add').disabled=true
 const failures=[],batch=compressionBatch(files)
 for(const [i,file] of files.entries())try{
 if(files.length>1)$('#add').textContent=(i+1)+'/'+files.length
 if(file.size>512*1024*1024)throw Error('512 MB limit')
 const compressed=await compressImport(file,batch,()=>file.arrayBuffer())
 if(!compressed){const check=pdf.getDocument(options(await file.arrayBuffer()));try{await check.promise}finally{await check.destroy()}}
 const id=await api('pdf?title='+encodeURIComponent(file.name.replace(/\.pdf$/i,'')+(compressed?' - compressed':'')),compressed||file)
 if(!compressed&&ipadUI&&file.webkitRelativePath)try{localStorage.setItem("relative."+id,file.webkitRelativePath)}catch{}
 if(!compressed&&pickedFiles.has(file))await rememberSource(id,{handle:pickedFiles.get(file),hash:id,path:file.lumosPath})
 if(list)await save({type:'member',id,list,on:true})
 await sync()
 }catch(err){failures.push(file.name+' — '+err.message)}
 $('#add').textContent='＋ Add PDFs';$('#add').disabled=false;$('#search').value='';draw()
 reportCompression(batch)
 if(failures.length)modal('Import failed').append(el('p',failures.join(' • ')))
}

function setMarker(on){endPicture();cancelPlacement();commentMode=false;$('#comment').classList.remove('on');$('#scroll').classList.remove('commentMode');modeUI('');resetEdit();stopErasing();textTool="";clearTimeout(touchApply);$("#scroll").classList.remove("textTool");cancelPen();writing=false;penPanel.hidden=true;penUI();picking='';marker=on;updateTools();updateDrawing()}


$('#marks').onclick=async()=>{
 const box=modal('Annotations'),loading=el('p','Loading annotations…')
 box.append(loading)
 try{await indexDocumentMarks(current,doc)}catch{}
 if(!loading.isConnected||!dialog.open)return
 loading.remove()
 if(!current.marks.size)box.append(el('p','Highlight a passage or place a comment.'))
 for(const m of current.marks.values()){
 const row=el('header','')
 row.append(button('p. '+m.page+' · '+((m.kind==='comment'?'Comment':m.text)||((m.style==='Strike'?'Strikethrough':m.style||'Highlight')+(m.excerpt?' · '+m.excerpt:''))),()=>{$('dialog').close();go(m.page)}),button('Delete',async()=>{await save({type:'erase',id:current.id,mark:m.mark});$('#marks').click()}))
 const tint=button('',()=>moreColors(m.color||'#ffdf38',async c=>{await changeColor(m,c);$('#marks').click()}))
 tint.className='markColor';tint.ariaLabel=tint.title='Change '+labelFor(m)+' color';tint.style.background=m.color||'#ffdf38'
 if(m.kind!=='nativeText')row.lastChild.before(tint);box.append(row)}
}
function rect([x,y,w,h],m={style,color},over=layer){
 if(m.style==='Squiggly'){y+=h*.82;h=Math.max(h*.14,3/Math.max(1,over.offsetHeight))}
 if(m.style==='Underline'||m.style==='Strike'){y+=m.style==='Underline'?h*.88:h*.48;h=m.style==='Underline'?Math.max(h*.095,2/Math.max(1,over.offsetHeight)):Math.max(h*.065,1.5/Math.max(1,over.offsetHeight))}
 const n=el('i','');if(m.mark)n.dataset.mark=m.mark;Object.assign(n.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'})
 if(/^#[a-f0-9]{6}$/i.test(m.color))n.style.background=m.color+(m.style==='Highlight'?'99':'ff')
 if(m.style==='Squiggly'){n.style.color=n.style.backgroundColor;n.style.background='transparent';n.style.backgroundImage='radial-gradient(ellipse at top, transparent 39%, currentColor 42% 60%, transparent 63%)';n.style.backgroundSize='7px 100%'}
 over.append(n);return n}
function overlay(){
 if(!current)return
 for(const slot of visibleSlots)drawSlot(slot)
 $('#marks').textContent='Annotations'
}
let layer=$('#overlay')
let drag
const clamp=n=>Math.max(0,Math.min(1,n))
function point(e){const r=layer.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width),clamp((e.clientY-r.top)/r.height)]}
function bindMarker(layer){
layer.onpointerdown=e=>{if(marker&&e.isPrimary&&e.button===0){layer.setPointerCapture(e.pointerId);drag={start:point(e),page,id:current.id}}}
layer.onpointermove=e=>{if(!drag||!e.isPrimary)return
 const [x,y]=point(e),[a,b]=drag.start
 drag.rect=[Math.min(a,x),Math.min(b,y),Math.abs(a-x),Math.abs(b-y)]
 drag.preview?.remove();drag.preview=rect(drag.rect,picking?{style:'Highlight',color}:undefined)}
layer.onpointercancel=()=>{drag=null;overlay()}
layer.onpointerup=e=>{if(!drag||!e.isPrimary)return
 const {id,page,rect}=drag;drag=null;overlay()
 if(rect&&rect[2]>.003&&rect[3]>.003){
 
 return save({type:'highlight',id,page,rect,mark:uuid(),style:'Highlight',color})}}
}
if(!installed&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
let fitPage=false,style='Highlight',color='#ffdf38',picking=''
const dialog=$('dialog'),close=()=>dialog.close()
const actions=(...items)=>{const row=el('div','');row.className='actions';row.append(...items);return row}
function jump(n){close();go(n)}
function textSpans(content,v,words){
 const ctx=document.createElement('canvas').getContext('2d')
 words.replaceChildren()
 let run=-1
 for(const item of content.items){
 if(!item.str)continue
 run++
 const [a,b,c,d,x,y]=pdf.Util.transform(v.transform,item.transform)
 const angle=Math.atan2(b,a),h=Math.hypot(c,d),font=content.styles[item.fontName]
 if(!h)continue
 const ascent=h*(font?.ascent||.82),span=el('span',item.str)
 ctx.font=h+'px sans-serif'
 const sx=item.width*v.scale/(ctx.measureText(item.str).width||1)
 Object.assign(span.style,{left:(x+ascent*Math.sin(angle))+'px',top:(y-ascent*Math.cos(angle))+'px',fontSize:h+'px',fontFamily:'sans-serif',transform:'rotate('+angle+'rad) scaleX('+sx+')'})
 span.dataset.run=run
 words.append(span)}

}
$('#browse').onclick=()=>browsePages()
function browsePages(host){
 const box=host||modal('Pages')
 async function show(first){
 box.replaceChildren()
 const thumbs=el('div','');thumbs.className='thumbs '+(localStorage.theme||'day')
 const prev=button('Earlier',()=>show(first-8)),next=button('Later',()=>show(first+8))
 prev.disabled=first<=1;next.disabled=first+8>doc.numPages
 box.append(actions(prev,next),thumbs)
 for(let n=first;n<=Math.min(first+7,doc.numPages);n++){
 if(!thumbs.isConnected||(!host&&!dialog.open))return
 const p=await doc.getPage(n),canvas=el('canvas',''),v=p.getViewport({scale:(androidUI?Math.min(540,Math.ceil(160*devicePixelRatio)):224)/p.getViewport({scale:1}).width})
 canvas.width=v.width;canvas.height=v.height
 const btn=button('Page '+n,()=>host?jumpToPage(n):jump(n));const preview=el('span','');preview.className='preview';preview.append(canvas);btn.prepend(preview);thumbs.append(btn)
 if(n===page)btn.className='on'
 await p.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise
 }}
 show(1+8*Math.floor((page-1)/8))
}
$('#bookmarks').onclick=()=>{
 const box=modal('Bookmarks')
 const add=button('＋ Bookmark page '+page,()=>promptText('Bookmark name',80,text=>save({type:'note',kind:'bookmark',id:current.id,page,mark:uuid(),text})))
 box.append(add)
 for(const m of [...current.marks.values()].filter(m=>m.kind==='bookmark').sort((a,b)=>a.page-b.page)){
 box.append(actions(button('p. '+m.page+' · '+m.text,()=>jump(m.page)),button('Delete',async()=>{await save({type:'erase',id:current.id,mark:m.mark});$('#bookmarks').click()})))}
}
$('#view').onclick=()=>{
 if(androidUI)return phoneView()
 const box=modal('Reading view');box.append(button(continuous?'Switch to single page':'Enable continuous scrolling',()=>{close();switchMode()}),button('Save PDF',()=>{close();exportMarked()}),button('Save As…',()=>{close();exportMarked(true)}))
 box.append(actions(...['Day','Paper','Night'].map(t=>button(t,()=>{localStorage.theme=t.toLowerCase();$('#reader').className=localStorage.theme;close()}))),
 button('Fit whole page',()=>{fitPage=true;scale=1;close();render()}),button('Fit width',()=>{fitPage=false;scale=1;close();render()}),
 button('Download original PDF',async()=>{download(await opened.get(current.id).original.getData(),current.title);close()}))
 box.append(button('Full screen',enterDisplay))
}
$('#reader').className=localStorage.theme||'day'
document.addEventListener('keydown',e=>{
 if(!current||dialog.open||colorDialog.open||e.target.matches('input,textarea,select'))return
 if((e.ctrlKey||e.metaKey)&&e.key==='f'){e.preventDefault();$('#find').click()}
 if(e.key==='ArrowRight')$('#next').click()
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.key==='Escape'&&!colorDialog.open)setMarker(false)
})
function download(data,name){
 if(installed)return nativeCall('save',{bytes:new Uint8Array(data),title:name})
 const link=el('a','');link.href=URL.createObjectURL(new Blob([data],{type:'application/pdf'}))
 link.download=name+'.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
const field=(title,value,type='text')=>{
 const label=el('label',title),input=el('input','');input.type=type;input.value=value;label.className='field';label.append(input);return label
}
const val=label=>label.querySelector('input').value
function output(box,make){
 const name=field('Copy name',current.title+' – edited'),status=el('p','The original and its Lumos annotations stay unchanged. Annotations are not copied.')
 const saveCopy=button('Save copy to library',()=>finish(true)),exportFile=button('Download copy',()=>finish(false))
 saveCopy.className='primary'
 async function finish(library){
 saveCopy.disabled=exportFile.disabled=true
 const title=val(name).trim()||'Edited PDF',book=current
 status.textContent='Preparing PDF…'
 try{
 const source=await PDFLib.PDFDocument.load(await doc.getData())
 await writePdfMarks(source,doc,book)
 const result=await make(source)
 const data=await result.save()
 if(library){
 if(data.length>512*1024*1024)throw Error('Copy exceeds the library limit. Choose Download copy.')
 const id=await api('pdf?title='+encodeURIComponent(title),data)
 for(const list of book.lists)await save({type:'member',list,id,on:true})
 await sync()
 if(box.contains(status)){close();$('#back').click();$('#search').value='';draw();if(id!==book.id)recordEdit({id,previous:book});await openBook(books.get(id))}
 }else{download(data,title);status.textContent='Download prepared.'}
 }catch(e){status.textContent=e.message;status.className='warn'}
 finally{saveCopy.disabled=exportFile.disabled=false}
 }
 box.append(name,status,saveCopy,exportFile)
}
$('#edit').onclick=()=>{
 setMarker(false)
 const box=modal('Edit PDF')
 box.append(button('Add text',()=>textMode('type')),button('Edit text',()=>textMode('change')),button('Organize or merge pages',organizePages))
}
function organizePages(){
 const box=modal('Organize pages'),n=doc.numPages
 const order=field('Page order',n===1?'1':'1-'+n),turn=field('Rotate these original pages',''+page),angle=el('select','')
 for(const t of [0,90,180,270])angle.add(new Option(t?'Rotate '+t+'° clockwise':'No rotation',t))
 const extra=el('input','');extra.type='file';extra.accept='application/pdf';extra.multiple=true
 const seq=()=>{const out=[]
 for(const part of val(order).split(',')){
 const token=part.trim().toLowerCase()
 if(token==='blank'){out.push(0);continue}
 const m=token.match(/^(\d+)(?:\s*-\s*(\d+))?$/)
 if(!m)throw Error('Use page numbers, ranges or blank.')
 const a=+m[1],b=+(m[2]||m[1])
 if(Math.min(a,b)<1||Math.max(a,b)>n)throw Error('Use pages from 1 to '+n+'.')
 if(out.length+Math.abs(b-a)+1>Math.max(n*2,1000))throw Error('Too many pages.')
 for(let i=a;;i+=a<b?1:-1){out.push(i);if(i===b)break}
 }return out}
 const input=order.querySelector('input')
 box.append(order,el('p','Enter pages in any order. Omit to delete, repeat to duplicate, or type blank to insert a page. Example for a 5-page file — 3, 1-2, blank, 5.'),
 actions(button('Only this page',()=>input.value=page),button('Add blank',()=>input.value+=', blank'),button('Reset',()=>input.value=n===1?'1':'1-'+n)),
 turn,angle,el('p','Append other PDFs (optional)'),extra,el('p','Page copies may lose outlines, interactive fields and links.'))
 output(box,async source=>{
 const pages=seq(),result=await PDFLib.PDFDocument.create()
 const targets=new Set()
 if(+angle.value)for(const t of val(turn).split(',')){
 if(!Number.isInteger(+t)||+t<1||+t>n)throw Error('Use comma-separated page numbers to rotate.')
 targets.add(+t)}
 const copies=await result.copyPages(source,pages.filter(Boolean).map(i=>i-1))
 let k=0
 for(const i of pages){
 if(!i){const {width,height}=source.getPage(page-1).getSize();result.addPage([width,height]);continue}
 const p=copies[k++]
 if(targets.has(i))p.setRotation(PDFLib.degrees((source.getPage(i-1).getRotation().angle+Number(angle.value))%360))
 result.addPage(p)}
 for(const file of extra.files){
 const more=await PDFLib.PDFDocument.load(await file.arrayBuffer())
 for(const p of await result.copyPages(more,more.getPageIndices()))result.addPage(p)}
 return result})
}




// Office-style command ribbon and document workspace.
const paths={
 eraser:'M3 14L14 3l7 7-10 11H9l-6-6zM8 9l7 7M9 21h12',
 pen:'M3 21l3-10 8-4 3 3-4 8zM3 21l6-6M14 7l3-4 4 4-4 3',redo:'M16 5l5 5-5 5M20 10H10a6 6 0 0 0 0 12',undo:'M8 5L3 10l5 5M4 10h10a6 6 0 0 1 0 12',
 select:'M5 3l14 10-7 1-3 7z',find:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 browse:'M3 3h7v8H3zM14 3h7v8h-7zM3 15h7v6H3zM14 15h7v6h-7z',
 bookmarks:'M6 3h12v18l-6-4-6 4z',view:'M3 5h18v14H3zM12 5v14',
 marker:'M4 15L16 3l5 5L9 20zM7 13l5 5M3 21h5',
 comment:'M4 4h16v13H10l-6 4zM8 9h8M8 13h5',
 marks:'M3 4h18v13H9l-6 4zM7 9h10M7 13h6',
 edit:'M4 16L17 3l4 4L8 20H4zM14 6l4 4M12 21h9',
 ink:'M12 3C9 8 5 11 5 15a7 7 0 0 0 14 0c0-4-4-7-7-12z',
 underline:'M6 4v7a6 6 0 0 0 12 0V4M4 21h16',
 strike:'M17 7c0-5-11-5-11 0 0 5 12 5 12 10 0 5-12 5-12 0M3 12h18',
 type:'M4 8V4h16v4M12 4v16M8 20h8',pages:'M4 3h12v14H4zM8 21h12V7M7 8h6M7 12h4',
 fit:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',download:'M12 3v12M6 9l6 6 6-6M4 16v5h16v-5',
 copy:'M8 8h12v13H8zM4 16V3h12'
}
function icon(key){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),line=document.createElementNS(ns,'path')
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
 line.setAttribute('d',paths[key]);svg.append(line);return svg
}
const tools=$('#tools'),tabs=el('div',''),bar=el('div',''),desk=el('div',''),rail=el('div','')
tabs.id='tabs';bar.id='bar';desk.id='desk';rail.id='rail'
$('#name').after(tabs);$('#back').ariaLabel='Library';$('#organize').ariaLabel='Collections';tools.after(desk,bar);desk.append(rail,$('#scroll'))
const percent=el('span','100%');percent.id='percent'
bar.append($('#prev'),$('#page'),$('#pages'),$('#next'),el('span',''),$('#minus'),percent,$('#plus'),$('#zoom'))
$('#zoom').replaceChildren(icon('fit'));$('#zoom').ariaLabel=$('#zoom').title='Fit width';$('#minus').ariaLabel='Zoom out';$('#plus').ariaLabel='Zoom in'
$('#browse').textContent='Thumbnails'
$('#back').textContent='‹  Library'
const extras={
 eraser:['Eraser ▾','eraser',()=>openEraser()],
 pen:['Ink','pen',()=>setWriting(!writing)],penOptions:['Width','ink',()=>penOptions()],undo:['Undo','undo',()=>undo()],redo:['Redo','redo',()=>redo()],savePdf:['Save PDF','download',()=>exportMarked()],saveAs:['Save As…','copy',()=>exportMarked(true)],flow:['Continuous','pages',()=>switchMode()],
 select:['Select','select',()=>{setMarker(false);getSelection().removeAllRanges()}],
 underline:['Underline','underline',()=>markWith('Underline')],
 strike:['Strikethrough','strike',()=>markWith('Strike')],
 type:['Add text','type',()=>textMode('type')],
 change:['Edit text','edit',()=>textMode('change')],

 arrange:['Organize pages','pages',organizePages],
 fit:['Fit page','fit',()=>{fitPage=true;scale=1;render()}],
 download:['Download','download',async()=>download(await doc.getData(),current.title)]
}
for(const [id,[title,key,fn]] of Object.entries(extras)){const b=button(title,fn);b.id=id;tools.append(b)}
$('#savePdf').title='Save PDF (Ctrl+S)'
$('#saveAs').title='Save As (Ctrl+Shift+S)'
const kinds={marker:'Highlight',underline:'Underline',strike:'Strike'}
for(const [id,kind] of Object.entries(kinds)){
 const arrow=button('▾',()=>annotationOptions(id,kind))
 arrow.id=id+'Options';arrow.className='markOptions'
 arrow.title=arrow.ariaLabel=(kind==='Strike'?'Strikethrough':kind)+' options'
 arrow.setAttribute('aria-expanded','false');tools.append(arrow)
}
$('#redo').title='Redo (Ctrl+Y or Ctrl+Shift+Z)'
$('#undo').title='Undo (Ctrl+Z)'
const groups={
 Home:'select pen penOptions eraser undo redo savePdf saveAs | find browse bookmarks | marker markerOptions underline underlineOptions strike strikeOptions comment | edit view',
 Edit:'undo redo savePdf saveAs select edit type change | arrange download',
 Page:'undo redo savePdf saveAs flow browse bookmarks arrange | fit view',
 Comment:'select pen penOptions eraser undo redo savePdf saveAs | marker markerOptions underline underlineOptions strike strikeOptions | comment marks',
 View:'undo redo savePdf saveAs flow view fit browse bookmarks | find download'
}
const commands=new Map([...tools.children].map(b=>[b.id,b]))
for(const [id,b] of commands){
 if(!b.classList.contains("markOptions"))b.prepend(icon(extras[id]?.[1]||id));b.classList.remove('primary')
 b.onmousedown=e=>{if(getSelection()?.toString())e.preventDefault()}
}
function ribbon(tab){
 for(const t of tabs.children)t.classList.toggle('active',t.textContent===tab)
 for(const b of commands.values())b.hidden=true
 tools.querySelectorAll('hr').forEach(n=>n.remove())
 for(const id of groups[tab].split(' ')){
 if(id==='|'){tools.append(el('hr',''));continue}
 const b=commands.get(id);b.hidden=false;tools.append(b)
 }
 tools.scrollLeft=0
}
for(const title of Object.keys(groups))tabs.append(button(title,()=>ribbon(title)))
ribbon('Home')
for(const id of ['browse','bookmarks','marks','find']){
 const b=button('',()=>commands.get(id).click());b.title=commands.get(id).textContent;b.ariaLabel=b.title;b.append(icon(id));rail.append(b)
}
const palette=[['Yellow','#ffdf38'],['Green','#42d392'],['Blue','#55a7ff'],['Pink','#fa77ad'],['Orange','#ff9138'],['Red','#ed4040'],['Purple','#ac72ef']]
let highlightMode=(localStorage.highlightMode||(androidUI?'text':'area'))==='text'?'text':'area'
const markColor=kind=>localStorage['markup'+kind]||localStorage.swopnoInk||'#ffdf38'
function rememberColor(kind,c){
 localStorage['markup'+kind]=c
 if(kind==='Highlight')color=c
 for(const [id,k] of Object.entries(kinds))commands.get(id).style.setProperty('--ink',markColor(k))
}
color=markColor('Highlight')
for(const [id,k] of Object.entries(kinds))commands.get(id).style.setProperty('--ink',markColor(k))
let menuColor=null
const menu=el('div','');menu.id='selectionMenu';menu.hidden=true;menu.setAttribute('aria-label','Text annotation options')
document.body.append(menu)
let selected=null,touchTimer,lastPointer=''
let paletteTimer,fadeTimer,holdUntil=0
function holdPalette(){
 clearTimeout(touchTimer);clearTimeout(paletteTimer);clearTimeout(fadeTimer)
 holdUntil=performance.now()+4500
 menu.style.opacity='1'
 paletteTimer=setTimeout(()=>{
  if(menu.hidden||colorDialog.open)return
  menu.style.opacity='0'
  fadeTimer=setTimeout(()=>hideMenu(),450)
 },4500)
}
menu.addEventListener('pointerdown',()=>{if(holdUntil)holdPalette()})
function hideMenu(){clearTimeout(paletteTimer);clearTimeout(fadeTimer);holdUntil=0;menu.style.opacity='';clearPicked();menu.hidden=true;menuColor=null;selected=null;clearTimeout(touchTimer)}
function readSelection(){
 if(fingerSelection?.data)return fingerSelection.data
 const s=getSelection(),words=(s.anchorNode?.nodeType===1?s.anchorNode:s.anchorNode?.parentElement)?.closest('.words')||$('#words')
 if(!words||!current||writing||marker||!s.rangeCount||s.isCollapsed||!words.contains(s.anchorNode)||!words.contains(s.focusNode)||!s.toString().trim())return
 return selectionData(words,s.getRangeAt(0))
}
function selectionData(words,range){
 const bounds=words.getBoundingClientRect(),parts=[],chunks=[]
 if(!bounds.width||!bounds.height)return
 const runs=words.querySelectorAll('span[data-run]')
 const first=range.startContainer.parentElement?.closest('[data-run]'),lastNode=range.endContainer.parentElement?.closest('[data-run]')
 const startIndex=first&&runs[+first.dataset.run]===first?+first.dataset.run:0
 const endIndex=lastNode&&runs[+lastNode.dataset.run]===lastNode?+lastNode.dataset.run:runs.length-1
 const r=document.createRange()
 for(let index=startIndex;index<=endIndex;index++){
 const node=runs[index]
 if(!range.intersectsNode(node))continue
 const t=node.firstChild
 if(!t)continue
 r.setStart(t,t===range.startContainer?range.startOffset:0)
 r.setEnd(t,t===range.endContainer?range.endOffset:t.length)
 if(r.collapsed||!r.toString().trim()&&!androidUI)continue
 if(androidUI)chunks.push(r.toString()+(node.nextSibling?.nodeName==='BR'?'\n':''))
 for(const box of r.getClientRects()){
 const x=clamp((box.left-bounds.left)/bounds.width),y=clamp((box.top-bounds.top)/bounds.height)
 const w=clamp((box.right-bounds.left)/bounds.width)-x,h=clamp((box.bottom-bounds.top)/bounds.height)-y
 if(w<=0||h<=0)continue
 const last=parts.at(-1)
 if(last&&Math.abs(last[1]-y)<h*.16&&Math.abs(last[3]-h)<h*.22&&x>=last[0]&&x-last[0]-last[2]<.009)last[2]=Math.max(last[2],x+w-last[0])
 else parts.push([x,y,w,h])
 }}
 if(!parts.length)return
 return {id:current.id,page:words.closest('.sheet').num,text:androidUI?chunks.join('').trim():range.toString(),bounds:range.getBoundingClientRect(),parts:parts.map(p=>p.map(v=>+v.toFixed(6)))}
}
let textTool='',selectionStart=null,touchApply,skipClick=false
const colorDialog=el('dialog','')
colorDialog.id='colorDialog'
document.body.append(colorDialog)
function moreColors(value,choose){
 const head=el('header',''),grid=el('div',''),custom=el('input',''),code=el('input','')
 head.append(el('h2','More colors'),button('✕',()=>colorDialog.close()))
 grid.className='bigPalette'
 const swatch=c=>{
 const b=button('',()=>{colorDialog.close();choose(c)})
 b.style.backgroundColor=c;b.title=c;b.ariaLabel=c;b.setAttribute('aria-pressed',String(c===value));grid.append(b)
 }
 for(let i=0;i<12;i++){const n=Math.round(255*i/11).toString(16).padStart(2,'0');swatch('#'+n.repeat(3))}
 for(const l of [.91,.78,.65,.54,.44,.34,.23,.14]){
 for(const h of [355,16,33,48,61,94,146,174,199,222,266,318]){
 const ch=n=>{
 const k=(n+h/30)%12
 const v=l-.88*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))
 return Math.round(255*v).toString(16).padStart(2,'0')}
 swatch('#'+ch(0)+ch(8)+ch(4))
 }}
 custom.type='color';custom.value=value;custom.ariaLabel='Custom color'
 code.value=value;code.maxLength=7;code.ariaLabel='Hex color';code.spellcheck=false
 custom.oninput=()=>code.value=custom.value
 code.oninput=()=>{code.setCustomValidity('');if(/^#[0-9a-f]{6}$/i.test(code.value))custom.value=code.value}
 const apply=button('Apply',()=>{
 if(!/^#[0-9a-f]{6}$/i.test(code.value)){code.setCustomValidity('Enter a hex color such as #1c78ed');code.reportValidity();return}
 colorDialog.close();choose(code.value.toLowerCase())})
 apply.className='primary'
 code.onkeydown=e=>{if(e.key==='Enter')apply.click()}
 colorDialog.replaceChildren(head,grid,actions(custom,code,apply))
 colorDialog.showModal()
}
function colors(value=color,apply=null){
 const row=el('div','');row.className='swatches'
 function pickColor(c){
 if(apply){apply(c);return}
 menuColor=c;row.replaceWith(colors(c))
 }
 for(const [name,v] of palette){
 const b=button('',()=>pickColor(v))
 b.title=name;b.ariaLabel=name;b.setAttribute('aria-pressed',String(value===v));b.style.background=v;row.append(b)}
 const more=button('More colors…',()=>moreColors(value,pickColor))
 more.className='moreColors';more.style.setProperty('--chosen',value)
 row.append(more);return row
}
const area=$('#scroll')
area.addEventListener('pointerdown',e=>{
 skipClick=false
 if(!e.isPrimary||e.button!==0)return
 selectionStart={x:e.clientX,y:e.clientY,slot:e.target.closest('.sheet')}
})
area.addEventListener('click',e=>{
 const s=e.target.closest('.sheet')
 if(typingMode||editor||!s||!current||writing||picking||skipClick||!getSelection().isCollapsed)return
 if(!selectionStart||selectionStart.slot!==s||Math.hypot(e.clientX-selectionStart.x,e.clientY-selectionStart.y)>4)return
 if(!eraseMode)selectAnnotation(s,e)
})
function applyTextTool(){
 if(!textTool||!current||colorDialog.open||dialog.open)return
 const data=readSelection()
 if(!data)return
 skipClick=true;markWith(textTool,data)
}
document.addEventListener('pointerup',e=>{
 if(!textTool||e.button!==0||!selectionStart?.slot||e.pointerType==='touch'||!readSelection())return
 setTimeout(applyTextTool,0)
})
document.addEventListener('keyup',e=>{if(e.key==='Shift')applyTextTool()})
function updateTools(){
 refreshQuickTools()
 for(const [id,kind] of [['marker','Highlight'],['underline','Underline'],['strike','Strike']]){
 const b=commands.get(id);b.classList.toggle('on',!picking&&(kind==='Highlight'?marker||textTool===kind:textTool===kind))
 b.setAttribute('aria-pressed',String(b.classList.contains('on')))
 }
 commands.get('select').classList.toggle('on',!marker&&!writing&&!textTool)
 commands.get('marker').lastChild.textContent=picking?'Cancel edit':androidUI?'Markup':'Highlight'
 tools.style.setProperty('--ink',color)
}
async function markWith(kind,automatic=null){
 const data=automatic||selected||readSelection()
 if(selected&&menuColor)rememberColor(kind,menuColor)
 hideMenu()
 if(!data){
 const enable=kind==='Highlight'?!marker&&textTool!==kind:textTool!==kind
 setMarker(false);style='Highlight'
 if(enable&&kind==='Highlight'&&highlightMode==='area'){setMarker(true);toast('Drag a box to highlight an area.')}
 else if(enable){
 textTool=kind;area.classList.add('textTool');updateTools()
 toast(androidUI?'Long-press text and adjust the handles.':'Select text to '+(kind==='Strike'?'strike through':kind.toLowerCase())+'. Press Esc or choose Select to stop.')
 }
 return
 }
 clearFingerSelection()
 if(data.parts.length>360){toast('Select a shorter passage.');return}
 const e={type:'highlight',id:data.id,page:data.page,rect:data.parts[0],parts:data.parts,style:kind,color:markColor(kind),mark:uuid(),excerpt:data.text.slice(0,100)}
 try{getSelection().removeAllRanges();if(!automatic)setMarker(false);await save(e)}
 catch(err){toast('Annotation could not be saved. '+err.message)}
}
function showMenu(data,x,y){
 selected=data;menuColor=null;menu.replaceChildren(colors())
 for(const [kind,title,id] of [['Highlight','Highlight','marker'],['Underline','Underline','underline'],['Strike','Strikethrough','strike']]){
 const b=button(title,()=>markWith(kind));b.prepend(icon(id));menu.append(b)}
 const copy=button('Copy',async()=>{await navigator.clipboard.writeText(data.text);clearFingerSelection();hideMenu()});copy.prepend(icon('copy'));menu.append(copy)
 menu.hidden=false
 menu.style.left=Math.max(6,Math.min(x,innerWidth-menu.offsetWidth-6))+'px'
 menu.style.top=Math.max(6,Math.min(y+menu.offsetHeight+10<innerHeight?y+6:data.bounds.top-menu.offsetHeight-8,innerHeight-menu.offsetHeight-6))+'px'
}
menu.onmousedown=e=>e.preventDefault()
$('#scroll').oncontextmenu=e=>{
 const data=readSelection()
 if(!data){
 const slot=e.target.closest('.sheet')
 if(slot?.ready&&!writing&&!eraseMode&&marksAt(slot,e).length){e.preventDefault();selectAnnotation(slot,e)}
 return
 }
 e.preventDefault();showMenu(data,e.clientX,e.clientY)
}
document.addEventListener('pointerdown',e=>{
 if(menu.contains(e.target)||colorDialog.contains(e.target))return
 lastPointer=e.pointerType;hideMenu()
},true)
document.addEventListener('selectionchange',()=>{
 if(fingerSelection||lastPointer!=='touch'||!current||marker||holdUntil>performance.now())return
 clearTimeout(touchTimer)
 if(textTool){clearTimeout(touchApply);touchApply=setTimeout(applyTextTool,androidUI?1100:650);return}
 touchTimer=setTimeout(()=>{
 const data=readSelection()
 if(data)showMenu(data,data.bounds.left,data.bounds.bottom+(androidUI?42:20))
 else if(performance.now()>=holdUntil)hideMenu()
 },350)
})
$('#scroll').addEventListener('scroll',()=>{if(performance.now()>=holdUntil)hideMenu()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideMenu()})
$('#marker').onclick=()=>{if(picking)setMarker(false);else markWith('Highlight')}


const layout=button('',()=>{localStorage.libraryLayout=$('#grid').classList.contains('rows')?'grid':'rows';showLayout()})
layout.id='layout';$('.intro').append(layout)
function showLayout(){
 const list=localStorage.libraryLayout!=='grid'
 $('#grid').classList.toggle('rows',list)
 layout.textContent=list?'▦  Grid view':'☰  List view'
}
showLayout()

// Pen is activated only by the toolbar. Pencil contacts follow the selected tool.
function ipadBrush(){
 return ['Pen','Pencil','Marker'].includes(localStorage.inkBrush)?localStorage.inkBrush:'Pen'
}
function inkSetting(name,initial){
 const value=Number(localStorage.getItem(name)??initial)
 return Number.isFinite(value)?Math.max(0,Math.min(100,value)):initial
}
function inkPanelOptions(){
 const selected=ipadBrush(),strip=el('div','')
 strip.className='brushStrip'
 const preview=svgNode('svg'),line=svgNode('path')
 preview.setAttribute('viewBox','0 0 280 38')
 preview.setAttribute('class','inkPreview')
 preview.setAttribute('aria-hidden','true')
 preview.append(line)
 line.setAttribute('stroke',penColor)
 line.setAttribute('stroke-linecap','round')
 line.setAttribute('stroke-width',penSize*1.7)
 line.setAttribute('fill','none')
 function redraw(){
  line.setAttribute('stroke-opacity',Math.max(5,inkSetting('inkOpacity',100))/100)
  const strength=1
  const samples=[]
  for(let i=0;i<=130;i++){
   const x=10+2*i
   const y=19+Math.sin(i*.154)*11*Math.sin(Math.PI*i/130)+Math.sin(i*1.87)*2.8*(1-strength)
   samples.push(x,y)
  }
  line.setAttribute('d',ipadCurve(samples,10000,10000))
 }
 for(const [label,width,opacity,stability] of [['Pen',1.5,100,68],['Pencil',1,100,100],['Marker',5,100,100]]){
  const b=button(label==="Pen"?"Ink":label,()=>{
   localStorage['brushSettings'+selected]=JSON.stringify([penSize,inkSetting('inkOpacity',100),100])
   let values
   try{values=JSON.parse(localStorage.getItem('brushSettings'+label))}catch{}
   penSize=penSizes.includes(values?.[0])?values[0]:width
   localStorage.penSize=penSize
   localStorage.inkBrush=label
   localStorage.inkOpacity=values?.[1]??opacity
   
   penUI()
  })
  const svg=svgNode('svg'),tip=svgNode('path')
  svg.setAttribute('viewBox','0 0 40 32')
  svg.setAttribute('aria-hidden','true')
  tip.setAttribute('d',label==='Pen'?'M12 32V17L17 8H23L28 17V32ZM18 8L20 2L22 8M12 19H28':label==='Pencil'?'M13 32V15L20 2L27 15V32M13 15H27M17 15V32M23 15V32M18 7H22':'M10 32V18L13 14V8L27 3V14L30 18V32M13 14H27M10 21H30')
  tip.setAttribute('fill','none');tip.setAttribute('stroke','currentColor')
  tip.setAttribute('stroke-width','1.6');tip.setAttribute('stroke-linejoin','round')
  svg.append(tip)
  const band=svgNode('rect')
  for(const [k,v] of Object.entries({x:label==='Marker'?10:13,y:24,width:label==='Marker'?20:14,height:6,fill:penColor}))band.setAttribute(k,v)
  svg.append(band);b.prepend(svg);b.setAttribute('aria-pressed',String(selected===label))
  strip.append(b)
 }
 penPanel.prepend(strip,preview)
 for(const [key,title,initial,min] of [['inkOpacity','Opacity',100,5]]){
  const row=el('label',title),slider=el('input',''),value=el('output','')
  slider.type='range';slider.min=min;slider.max=100;slider.value=inkSetting(key,initial)
  slider.ariaLabel=title
  value.textContent=slider.value+'%'
  slider.oninput=()=>{localStorage[key]=slider.value;value.textContent=slider.value+'%';redraw()}
  row.append(slider,value);penPanel.append(row)
 }
 redraw()
 for(const [key,label] of [['fingerInk','Draw with finger'],['pencilPressure','Stylus pressure']]){
  if(!ipadUI&&key==='fingerInk')continue
  const row=el('label',''),input=el('input','')
  input.type='checkbox';input.checked=key==='pencilPressure'?localStorage[key]!=='off':localStorage[key]==='on'
  input.onchange=()=>localStorage[key]=input.checked?'on':'off'
  row.append(input,document.createTextNode(label));penPanel.append(row)
 }
}

// Use the same midpoint spline while writing, after pen-up, and when exporting.
function ipadCurve(pts,w,h,state={}){
 if(pts.length<2)return ''
 const X=i=>Math.round(pts[i]*w/10)/1000,Y=i=>Math.round(pts[i+1]*h/10)/1000
 state.d??='M '+X(0)+' '+Y(0)
 state.cursor??=2
 for(;state.cursor<pts.length;state.cursor+=2){
  const i=state.cursor
  state.d+=' Q '+X(i-2)+' '+Y(i-2)+' '+(X(i-2)+X(i))/2+' '+(Y(i-2)+Y(i))/2
 }
 return state.d+(pts.length===2?' l 0.01 0':' L '+X(pts.length-2)+' '+Y(pts.length-2))
}
function samplePencil(e){
 const s=stroke,{m,bounds:b}=s,pts=m.points
 s.usePressure??=e.pointerType==='pen'&&localStorage.pencilPressure!=='off'
 s.stability=1
 const events=e.getCoalescedEvents?.()||[]
 for(let i=0;i<=events.length;i++){
  const t=events[i]||e
  const x=t.clientX-b.left,y=t.clientY-b.top
  if(t.pressure>0&&s.usePressure)s.pressure=s.pressure==null?t.pressure:s.pressure*.6+t.pressure*.4
  const last=s.raw,end=i===events.length&&e.type==='pointerup'
  if(last&&last.x===x&&last.y===y&&!end)continue
  const dt=last?Math.min(40,Math.max(1,t.timeStamp-last.time)):1
  s.raw={x,y,time:t.timeStamp}
  // Low-pass velocity independently of position to avoid chasing slow hand tremor.
  const v=1-Math.exp(-dt/24)
  s.vx=(s.vx||0)*(1-v)+(last?(x-last.x)/dt*v:0)
  s.vy=(s.vy||0)*(1-v)+(last?(y-last.y)/dt*v:0)
  const speed=Math.hypot(s.vx,s.vy)
  const tau=24/(1+speed*7)+1.5
  const alpha=!last||end||!tau?1:1-Math.exp(-dt/tau)
  s.fx=last?s.fx+(x-s.fx)*alpha:x
  s.fy=last?s.fy+(y-s.fy)*alpha:y
  const u=Math.round(10000*clamp(s.fx/b.width)),w=Math.round(10000*clamp(s.fy/b.height))
  if(pts.at(-2)===u&&pts.at(-1)===w)continue
  if(!end&&pts.length&&Math.hypot((u-pts.at(-2))*b.width,(w-pts.at(-1))*b.height)<10000*(.28+s.stability*1.35))continue
  pts.push(u,w)
  if(s.usePressure)(m.pressures??=[]).push(Math.round((s.pressure??.5)*1000)/1000)
 }
 if(!frame)frame=requestAnimationFrame(()=>{
  frame=0
  if(stroke!==s)return
  if(m.pressures?.length){trace(s.path,pts);return}
  let path=ipadCurve(pts,paper.width,paper.height,s)
  // Extend the preview by a few pixels only. The prediction never enters the saved stroke.
  const speed=Math.hypot(s.vx,s.vy)
  if(speed>.07){
   const lead=Math.min(5,3/speed)
   path+=' L '+clamp((s.fx+s.vx*lead)/b.width)*paper.width+' '+clamp((s.fy+s.vy*lead)/b.height)*paper.height
  }
  s.path.setAttribute('d',path)
 })
}
function finishPencilPoints(m){
 // Preserve corners and the final endpoint when fitting long handwriting into the shared event format.
 let p=m.points
 while(p.length>2800){
  const next=p.slice(0,2)
  for(let i=2;i+3<p.length-2;i+=4){
   const bend=j=>Math.abs((p[j]-p[j-2])*(p[j+3]-p[j+1])-(p[j+1]-p[j-1])*(p[j+2]-p[j]))
   const j=bend(i)>bend(i+2)?i:i+2
   next.push(p[j],p[j+1])
  }
  next.push(...p.slice(-2));p=next
 }
 if(m.pressures&&m.pressures.length!==p.length/2)m.pressures=Array.from({length:p.length/2},(_,i)=>m.pressures[Math.round(i*(m.pressures.length-1)/(p.length/2-1))])
 m.points=p
}

// Handwriting uses page-relative coordinates, independent of screen resolution.
const svgNode=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag)
let strokes=svgNode('svg')
strokes.id='strokes';strokes.setAttribute('preserveAspectRatio','none')
layer.before(strokes)
const penColors=[['Black','#17212b'],['Blue','#2257db'],['Red','#df3139'],['Green','#00875b'],['Purple','#8347cc'],['Orange','#ed7818'],['Pink','#db347c'],['White','#ffffff']]
const penSizes=[.5,1,1.5,2,3,5]
let penColor=localStorage.penColor||'#2257db',penSize=Number(localStorage.penSize)||1.5
let writing=false,stroke=null,paper={width:1,height:1},frame=0
const saving=new Map()
const penPanel=el('div','');penPanel.id='penPanel';penPanel.hidden=true
$('#reader').append(penPanel)
function penUI(){
 if(document.getElementById('quickDraw'))showDrawingState()
 const pen=commands.get('pen'),settings=commands.get('penOptions')
 pen.classList.toggle('on',writing);pen.setAttribute('aria-pressed',String(writing))
 settings.title='Ink color and width · '+penSize+' pt'
 settings.style.setProperty('--pen',penColor)
 if(androidUI)pen.style.setProperty('--penInk',penColor)
 settings.lastChild.textContent=penSize+' pt ▾'
 settings.setAttribute('aria-expanded',String(!penPanel.hidden))
 penPanel.replaceChildren()
 const swatches=el('div',''),sizes=el('div','')
 swatches.className='penColors';sizes.className='penSizes'
 for(const [name,c] of penColors){
 const b=button('',()=>{penColor=c;localStorage.penColor=c;penUI()})
 b.title=name;b.ariaLabel=name;b.style.backgroundColor=c;b.setAttribute('aria-pressed',String(c===penColor));swatches.append(b)
 }
 for(const n of penSizes){
 const b=button(n+'',()=>{penSize=n;localStorage.penSize=n;penUI()})
 b.title=n+' pt';b.ariaLabel=b.title;b.setAttribute('aria-pressed',String(n===penSize))
 const sample=el('span','');sample.style.height=Math.max(1,n*1.8)+'px';b.prepend(sample);sizes.append(b)
 }
 const more=button('More colors…',()=>moreColors(penColor,c=>{penColor=c;localStorage.penColor=c;if(fullState&&!writing)setWriting(true);penUI();if(fullState){penPanel.hidden=false;eraseModes.hidden=false;showDrawingState()}}))
 more.className='moreColors';more.style.setProperty('--chosen',penColor)
 penPanel.append(el('b','Ink color'),swatches,more,el('b','Stroke width (pt)'),sizes)
 inkPanelOptions()
}
function setWriting(on){
 setMarker(false);writing=on
 if(on){getSelection().removeAllRanges();updateDrawing();commands.get('select').classList.remove('on')}
 penUI()
}
function penOptions(anchor=commands.get('penOptions')){
 if(!penPanel.hidden){penPanel.hidden=true;penUI();return}
 setWriting(true);penPanel.hidden=false;penUI()
 const r=anchor.getBoundingClientRect()
 penPanel.style.left=Math.max(5,Math.min(r.left-40,innerWidth-penPanel.offsetWidth-5))+'px'
 penPanel.style.top=(r.bottom+6)+'px'
}
document.addEventListener('pointerdown',e=>{
 if(!drawPop.contains(e.target)&&!colorDialog.contains(e.target)&&!penPanel.hidden&&!penPanel.contains(e.target)&&!commands.get('penOptions').contains(e.target)&&!(androidUI&&commands.get('pen').contains(e.target))){penPanel.hidden=true;penUI()}
},true)
function inkPath(m){
 const path=svgNode('path')
 path.setAttribute('stroke',/^#[a-f0-9]{6}$/i.test(m.color)?m.color:'#17212b')
 path.setAttribute('stroke-width',Number.isFinite(m.weight)?Math.max(.5,Math.min(50,m.weight)):1.5)
 if(Number.isFinite(m.inkOpacity))path.setAttribute('stroke-opacity',clamp(m.inkOpacity))
 path.setAttribute('data-id',m.mark);path.markSource=m
 return path
}
function trace(path,points,base=paper){if(path.markSource.pressures?.length&&points.length>2){path.style.fill=path.getAttribute('stroke');path.style.fillOpacity=path.markSource.inkOpacity??1;path.style.stroke='none'}path.setAttribute('d',inkCurve(path.markSource,points,base.width,base.height))}
function redrawInk(strokes,paper,page){
 strokes.setAttribute('viewBox','0 0 '+paper.width+' '+paper.height)
 const keep=new Set()
 for(const m of [...current.marks.values(),...saving.values()]){
 if(m.id!==current.id||m.page!==page||m.style!=='Pen'||keep.has(m.mark))continue
 if(!Array.isArray(m.points)||m.points.length<2||m.points.length%2||!m.points.every(Number.isFinite))continue
 keep.add(m.mark)
 }
 for(const path of [...strokes.children]){
 if(path===stroke?.path)continue
 const id=path.dataset.id
 if(!keep.has(id)||path.markSource!==(current.marks.get(id)||saving.get(id)))path.remove()
 else keep.delete(id)
 }
 for(const id of keep){

 const m=current.marks.get(id)||saving.get(id),path=inkPath(m)
 trace(path,m.points,paper);strokes.append(path)
 }
}
function samplePen(e){
 if(installed)return samplePencil(e)
 const {bounds,m}=stroke,pts=m.points
 const samples=e.getCoalescedEvents?.()
 for(const t of samples?.length?samples:[e]){
 const x=Math.round(10000*clamp((t.clientX-bounds.left)/bounds.width)),y=Math.round(10000*clamp((t.clientY-bounds.top)/bounds.height))
 if(pts.at(-2)===x&&pts.at(-1)===y)continue
 pts.push(x,y)
 // Limit unusually long strokes to the server's event size while retaining both endpoints.
 if(pts.length>2800)m.points=pts.filter((_,i)=>i%4<2)
 if(m.points!==pts)break
 }
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(stroke)trace(stroke.path,stroke.m.points)})
}
function cancelPen(){
 if(frame)cancelAnimationFrame(frame)
 frame=0;stroke?.path.remove();stroke=null
 $('#reader').classList.remove('writingNow')
}
async function finishPen(){
 const {m,path}=stroke
 if(frame){cancelAnimationFrame(frame);frame=0}
 if(installed)finishPencilPoints(m)
 trace(path,m.points);stroke=null;$('#reader').classList.remove('writingNow')
 saving.set(m.mark,m)
 
 try{await save(m)}
 catch(e){path.remove();toast('Stroke could not be saved. '+e.message)}
 finally{saving.delete(m.mark)}
}
function beginPen(layer,e){
 if(gesture||!writing||stroke||e.button!==0||!e.isPrimary)return
 e.preventDefault();layer.setPointerCapture(e.pointerId)
 const m={id:current.id,type:'highlight',style:'Pen',mark:uuid(),page,weight:penSize,color:penColor,rect:[0,0,0,0],points:[]}
 if(installed){m.inkCurve=1;m.inkOpacity=Math.max(5,inkSetting('inkOpacity',100))/100}
 stroke={pencil:ipadUI&&e.pointerType==='pen',m,path:inkPath(m),pointer:e.pointerId,bounds:layer.getBoundingClientRect()}
 strokes.append(stroke.path);$('#reader').classList.add('writingNow');samplePen(e)
}
function bindPen(layer){
layer.addEventListener('pointerdown',e=>beginPen(layer,e))
layer.addEventListener('pointermove',e=>{if(stroke?.pointer===e.pointerId)samplePen(e)})
layer.addEventListener('pointerup',e=>{if(stroke?.pointer===e.pointerId){samplePen(e);finishPen()}})
layer.addEventListener('lostpointercapture',e=>{if(stroke?.pointer===e.pointerId)cancelPen()})
}
penUI()


updateTools()

// Serialize local changes so Ctrl+Z works even during a pending save.
let pendingEdit=Promise.resolve()
const undoStack=[],redoStack=[]
function recordEdit(change){
 for(let i=redoStack.length-1;i>=0;i--){
 const next=redoStack[i]
 if((next.previous?.id??next.id)===change.id)redoStack.splice(i,1)
 }
 undoStack.push(change)
}
function queued(fn){
 const job=pendingEdit.then(fn)
 pendingEdit=job.catch(()=>{})
 return job
}
async function commit(e){await api('event',JSON.stringify(e));await sync()}
function save(e){
 if(!['note','highlight','erase','member'].includes(e.type))return commit(e)
 return queued(async()=>{
 const b=books.get(e.id),before=b?.marks.get(e.mark),wasMember=b?.lists.has(e.list)
 await commit(e)
 if(!b)return
 const inverse=e.type==='member'?{...e,on:wasMember}:before||{type:'erase',id:e.id,mark:e.mark}
 if(e.type==='erase'&&!before||e.type==='member'&&wasMember===e.on)return
 recordEdit({id:e.id,inverse,expected:e})
 })
}
function undo(){return stepHistory(false)}
function redo(){return stepHistory(true)}
function stepHistory(forward){
 const book=current
 if(!book||!finishTyping())return
 return queued(async()=>{
 const source=forward?redoStack:undoStack,target=forward?undoStack:redoStack
 const i=source.findLastIndex(u=>(forward&&u.previous?u.previous.id:u.id)===book.id)
 if(i<0){toast('No more changes to '+(forward?'redo':'undo')+' in this document.');return}
 const entry=source[i],{inverse,expected,previous,batch,after}=entry
 if(previous){
 if(current!==book)return
 $('#back').click();await openBook(forward?books.get(entry.id):previous)
 toast(forward?'Edited copy reopened':'Original reopened. The edited copy is still in the library.')
 }else{
 const from=forward?(batch||[inverse]):(after||[expected])
 const to=forward?(after||[expected]):(batch||[inverse])
 const intact=from.every(e=>e.type==='member'?book.lists.has(e.list)===e.on:
 e.type==='erase'?!book.marks.has(e.mark):JSON.stringify(book.marks.get(e.mark))===JSON.stringify(e))
 if(!intact){source.splice(i,1);toast('This item has changed since the last edit.');return}
 if(batch)await commitGroup(to)
 else await commit(to[0])
 const at=expected?.page||inverse?.page||batch?.[0].page
 if(current===book&&at&&page!==at)go(at)
 toast(forward?'Change redone':batch?'Erased ink restored':inverse.type==='erase'?'Annotation undone':inverse.type==='member'?'Collection change undone':'Annotation restored')
 }
 source.splice(i,1);target.push(entry)
 })
}
document.addEventListener('keydown',e=>{
 if(!current||dialog.open||colorDialog.open||e.target.matches('input,textarea,[contenteditable=true]')||!(e.ctrlKey||e.metaKey))return
 const key=e.key.toLowerCase()
 if(key==='z'||key==='y'){e.preventDefault();if(key==='y'||e.shiftKey)redo();else undo()}
 
 if(['+','=','-','0'].includes(key)){e.preventDefault();if(key==='0')$('#zoom').click();else zoomTo(scale+(key==='-'?-.25:.25))}
})
function inkCurve(m,points,w,h){if(m.pdfRef){
 const path=[]
 for(let i=0;i<points.length;i+=2)path.push((i?'L':'M')+points[i]*w/10000+' '+points[i+1]*h/10000)
 return path.join(' ')+(points.length===2?' l.01 0':'')
 }
 if(m.pressures?.length&&points.length>2)return pressurePath(m,points,w,h);return m?.inkCurve===1?ipadCurve(points,w,h):smooth(points,w,h)}
function smooth(points,w,h){
 const a=[]
 for(let i=0;i<points.length;i+=2){
 const x=points[i]*w/10000,y=points[i+1]*h/10000,last=a.at(-1)
 if(last&&i+2<points.length&&Math.hypot(x-last[0],y-last[1])<.23)continue
 a.push([x,y])
 }
 // Average along the curve, so dense slow samples get the same treatment
 // as fast motion. Clamp displacement near turns and anchor both ends.
 const travel=[0]
 for(let i=1;i<a.length;i++)travel.push(travel[i-1]+Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]))
 const radius=Math.min(4.2,Math.max(1.45,w*.005))
 const clean=a.map(([x,y],i)=>{
 if(!i||i===a.length-1)return [x,y]
 let dx=0,dy=0,total=0
 for(let j=Math.max(0,i-12);j<=Math.min(i+12,a.length-1);j++){
 const t=Math.abs(travel[i]-travel[j])/radius
 if(t>1)continue
 const len=(travel[j+1]??travel[j])-(travel[j-1]??travel[j])
 const weight=(1-t*t)**2*Math.min(radius,len)
 dx+=(a[j][0]-x)*weight;dy+=(a[j][1]-y)*weight;total+=weight
 }
 const [u,v]=a[i-1],[r,s]=a[i+1]
 const bend=Math.hypot(u+r-2*x,v+s-2*y)
 const k=.18/(1+bend*.3)
 const ox=dx/(total||1)+k*(u+r-2*x),oy=dy/(total||1)+k*(v+s-2*y)
 const damp=Math.min(.92,radius*.31/(Math.hypot(ox,oy)||1))
 return [x+ox*damp,y+oy*damp]
 })
 const pt=p=>p.map(n=>+n.toFixed(3)).join(' ')
 let d='M '+pt(clean[0])
 if(clean.length===1)return d+' l 0.01 0'
 for(let i=1;i<clean.length;i++){
 const p=clean[i-2]||clean[0],q=clean[i-1],r=clean[i],s=clean[i+1]||r
 const dist=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1])
 const step=dist(q,r),k=step/(3*(dist(p,q)+step||1)),j=step/(3*(dist(r,s)+step||1))
 d+=' C '+pt(q.map((x,t)=>x+(r[t]-p[t])*k))+' '+pt(r.map((x,t)=>x-(s[t]-q[t])*j))+' '+pt(r)
 }
 return d
}
let exporting=false
document.addEventListener('keydown',e=>{
 if(!current||dialog.open||colorDialog.open||!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=='s')return
 e.preventDefault();e.stopPropagation()
 if(!e.repeat)e.shiftKey?exportMarked(true):exportMarked()
},true)
async function exportMarked(asCopy=false,sharing=false,printing=false,forCompression=false){
 if(exporting||!current||!finishTyping())return
 finishComment()
 exporting=true
 const book=current
 try{
 if(stroke)await finishPen()
 await pendingEdit;await sync();const tab=opened.get(book.id)
 if(!tab)throw Error('Reopen the PDF and try again.')
 const localOnly='Saved in Lumos. No writable original linked. Use Save As to export.'
 if(!forCompression&&!printing&&!asCopy&&!sharing&&ipadUI){
  const source=await linkedSource(book.id)
  if(!source)return toast(localOnly)
  if(await source.handle.queryPermission({mode:'readwrite'})!=='granted'&&await source.handle.requestPermission({mode:'readwrite'})!=='granted')return toast(localOnly)
 }
 if(ipadUI)await applyNative(tab,false)
 const source=tab.doc
 if(forCompression&&!book.pdfErased.size&&[...book.marks.values()].every(m=>book.pdfOriginal.get(m.mark)===m))return source.getData()
 const lib=PDFLib,pdfOut=await lib.PDFDocument.load(await source.getData()),ctx=pdfOut.context
 await writePdfMarks(pdfOut,source,book)
 const byPage=new Map()
 for(const m of book.marks.values()){
 if(m.pdfRef)continue
 if(!byPage.has(m.page))byPage.set(m.page,[])
 byPage.get(m.page).push(m)
 }
 for(const [num,marks] of byPage){
 const out=pdfOut.getPage(num-1),v=(await source.getPage(num)).getViewport({scale:1})
 const {width:w,height:h,rotation}=v,rotate=lib.degrees(rotation)
 const at=(x,y)=>{const [a,b]=v.convertToPdfPoint(x,y);return {x:a,y:b}}
 const unit=1/(v.userUnit||1)
 let notes=0
 for(const m of marks){
 const hex=/^#[a-f0-9]{6}$/i.test(m.color)?m.color:'#ffdf38'
 const c=lib.rgb(...hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255))
 if(m.kind==='nativeText')continue
 if(m.parts?.length&&['Highlight','Underline','Strike'].includes(m.style)&&/^#[0-9a-f]{6}$/i.test(m.color)){addTextMarkup(out,m,v);continue}
 if(m.kind==='shape'){out.drawSvgPath(objectPath(m,w,h),{...at(0,0),scale:unit,rotate,borderColor:c,borderWidth:m.weight});continue}
 if(m.kind==='image'){
  const [x,y,a,b]=m.rect
  const img=m.image.startsWith('data:image/png;')?await pdfOut.embedPng(m.image):await pdfOut.embedJpg(m.image)
  out.drawImage(img,{...at(x*w,(y+b)*h),width:a*w*unit,height:b*h*unit,rotate});continue
 }
 if(m.kind==='textbox'){await printText(m,pdfOut,out,v,at,unit,rotate);continue}
 if(m.type==='note'){
 const pos=m.kind==='comment'?at(m.x*w,m.y*h):at(14+Math.floor(notes*23/(h-40))*24,24+(notes++*23)%Math.max(24,h-40))
 const size=16*unit,offset=m.kind==='comment'?size/2:0
 const obj=ctx.obj({Type:'Annot',Subtype:'Text',Name:'Comment',Rect:[pos.x-offset,pos.y-offset,pos.x+size-offset,pos.y+size-offset],Contents:lib.PDFHexString.fromText((m.kind==='bookmark'?'Bookmark · ':'')+m.text),C:[c.red,c.green,c.blue],F:4,P:out.ref})
 out.node.addAnnot(ctx.register(obj));continue
 }
 if(m.style==='Pen'){
 if(m.pressures?.length&&m.points.length>2){out.drawSvgPath(pressurePath(m,m.points,w,h),{...at(0,0),scale:unit,rotate,color:c,opacity:m.inkOpacity??1});continue}
 out.drawSvgPath(inkCurve(m,m.points,w,h),{borderOpacity:Number.isFinite(m.inkOpacity)?clamp(m.inkOpacity):1,...at(0,0),scale:unit,rotate,borderColor:c,borderWidth:m.weight||1.5,borderLineCap:lib.LineCapStyle.Round})
 continue
 }
 for(const [x,y,a,b] of m.parts||[m.rect]){
 if(m.style==='Underline'||m.style==='Strike'){
 const line=h*(y+b*(m.style==='Strike'?.48:.88))
 out.drawLine({start:at(x*w,line),end:at((x+a)*w,line),thickness:(m.style==='Underline'?Math.max(1.1,h*b*.095):Math.max(.65,h*b*.065))*unit,color:c})
 }else out.drawRectangle({...at(x*w,(y+b)*h),width:a*w*unit,height:b*h*unit,rotate,color:c,opacity:.55,blendMode:lib.BlendMode.Multiply})
 }
 }
 }
 const data=await pdfOut.save()
 if(forCompression)return data
 if(printing)return await printBytes(data)
 if(sharing)return await shareDocument(book,data)
 const ok=ipadUI&&!asCopy?await browserSave(book,data,false):installed?await nativeCall('save',{bytes:data,title:book.title,id:book.id,asCopy}):await browserSave(book,data,asCopy)
 if(ok==='library')return toast(localOnly)
 if(ok)toast(asCopy?'Copy saved':'Changes saved to the original PDF')
 }catch(e){if(forCompression)throw e;if(e.name!=='AbortError')toast((printing?'Could not print the PDF. ':sharing?'Could not share the PDF. ':'Could not save the PDF. ')+e.message)}
 finally{exporting=false}
}


// Continuous document layout. Keep only nearby pages rendered.
const scroller=$('#scroll')
let continuous=localStorage.pagesMode!=='single',observer,slots=[],activeSlot,scrollTimer,zoomTimer,scrollFrame,gesture,manualUntil=0
const visibleSlots=new Set()
function disposePages(){
 clearFingerSelection()
 clearPreview();cancelAnimationFrame(tapZoom);stopZoomTween();cancelAnimationFrame(pinchFrame);pinchFrame=0;pinchTarget=null
 finishComment()
 if(editor)finishTyping()
 resetEdit()
 clearTimeout(scrollTimer);clearTimeout(zoomTimer);cancelAnimationFrame(scrollFrame)
 scrollFrame=0;observer?.disconnect();gesture=null;cancelPen();drag=null
 for(const slot of visibleSlots)slot.job?.cancel()
 visibleSlots.clear();slots=[];scroller.replaceChildren();activeSlot=null
}
function metrics(){
 $('#page').value=page;$('#prev').disabled=page===1;$('#next').disabled=page===doc.numPages
 percent.textContent=Math.round(scale*100)+'%';slider.value=Math.round(scale*100)
}
function rememberPage(){
 clearTimeout(scrollTimer)
 const id=current.id,n=page
 current.page=n
 scrollTimer=setTimeout(()=>{scrollTimer=0;save({type:'page',id,page:n})},280)
}
function focusSlot(slot,record=true){
 if(!slot||activeSlot===slot)return
 if(activeSlot)for(const n of activeSlot.querySelectorAll('[id]'))n.removeAttribute('id')
 activeSlot?.removeAttribute('id')
 activeSlot=slot;slot.id='sheet';page=slot.num;metrics()
 if(slot.ready)activate(slot)
 if(record)rememberPage()
}
function activate(slot){
 for(const name of ['canvas','words','strokes','overlay'])slot[name].id=name
 layer=slot.overlay;strokes=slot.strokes;paper=slot.base
}
function updateDrawing(){
 scroller.classList.toggle('marking',!!(writing||marker||eraseMode))
}
function drawSlot(slot){
 if(picture?.slot===slot){
  const saved=current.marks.get(picture.m.mark)
  if(!saved||saved.image!==picture.m.image||saved.rect.some((n,i)=>n!==picture.m.rect[i]))endPicture()
 }
 if(!slot.ready)return
 const {base,overlay:over,strokes:svg,num}=slot
 for(const n of slot.querySelectorAll(".placedObject"))n.remove()
 over.replaceChildren();drawTexts(slot);drawComments(slot)
 redrawInk(svg,base,num)
 for(const m of current.marks.values())if(m.page===num&&m.rect&&m.style!=='Pen'){
 if(m.kind==='shape'||m.kind==='image'){drawObject(slot,m);continue}
 for(const part of (Array.isArray(m.parts)?m.parts:[m.rect]))if(Array.isArray(part)&&part.length===4&&part.every(Number.isFinite))rect(part,m,over)}
}
function slotSize(slot,cw=scroller.clientWidth,ch=scroller.clientHeight){
 const b=slot.base
 const width=spread&&!fullState?Math.max(40,(cw-26)/2):(fullState?Math.max(cw,ch*b.width/b.height):Math.min(cw-(androidUI?8:28),fitPage?(ch-64)*b.width/b.height:Infinity))
 slot.style.width='calc('+width+'px * var(--magnification))';slot.style.height='calc('+width*b.height/b.width+'px * var(--magnification))'
 slot.unitWidth=width;slot.px=width*scale;if(slot.ready)drawTexts(slot)
 if(!spread&&slot===slots.at(-1))slot.style.marginBottom=Math.max(0,ch-slot.px*b.height/b.width-70)+'px'
}
async function loadSlot(slot){
 if(slot.promise)return slot.promise
 const source=doc,token=renderId,gen=++slot.gen
 visibleSlots.add(slot)
 const stale=()=>!slot.isConnected||token!==renderId||gen!==slot.gen
 slot.promise=(async()=>{
 try{
 const p=await source.getPage(slot.num)
 if(stale())return
 const old=activeSlot.offsetTop
 slot.base=p.getViewport({scale:1});slotSize(slot);queueRails()
 if(slot.num<page)scroller.scrollTop+=activeSlot.offsetTop-old
 const w=slot.px,renderScale=scale
 const ratio=androidUI?Math.min(Math.max(2,devicePixelRatio),4096/w,4096*slot.base.width/(slot.base.height*w),Math.sqrt(7500000*slot.base.width/slot.base.height)/w)
 :Math.min(devicePixelRatio,2,3200/w,Math.sqrt(9000000*slot.base.width/slot.base.height)/w)
 const v=p.getViewport({scale:w*ratio/slot.base.width}),canvas=el('canvas','')
 canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height)
 const embedded=await pageMarkup(current,p).catch(()=>null)
 if(stale())return
 slot.job=p.render({canvasContext:canvas.getContext('2d'),viewport:v,...embedded?.options})
 await slot.job.promise
 if(stale())return
 slot.oldScale=renderScale;slot.canvas=canvas;slot.words=el('div','');slot.words.className='words'
 slot.overlay=el('div','');slot.overlay.className='overlay'
 slot.strokes=svgNode('svg');slot.strokes.setAttribute('class','strokes');slot.strokes.setAttribute('preserveAspectRatio','none')
 slot.replaceChildren(canvas,slot.words,slot.strokes,slot.overlay)
 bindMarker(slot.overlay);bindPen(slot.overlay)
 if(renderScale!==scale){slot.words.style.transformOrigin='top left';slot.words.style.transform='scale('+scale/renderScale+')'}
 slot.ready=true
 if(slot===activeSlot)activate(slot)
 slot.embeddedComments=[]
 drawSlot(slot)
 readEmbeddedComments(slot,p,stale,embedded).catch(()=>{})
 const text=await p.getTextContent()
 if(stale())return
 const textViewport=p.getViewport({scale:w/slot.base.width})
 if(androidUI){
 const layer=slot.words
 try{await phoneText(text,textViewport,layer)}catch(error){if(!stale())textSpans(text,textViewport,layer)}
 if(stale())return
 }else textSpans(text,textViewport,slot.words)
 paintMatches(slot);if(typingMode==='change')prepareLines(slot)
 }catch(e){if(!stale()&&e.name!=='RenderingCancelledException')toast(e.message)}
 })()
 return slot.promise
}
function unloadSlot(slot){
 if(preview||fingerSelection?.slot===slot)return
 if(slot===editor?.slot||slot===activeSlot||!slot.promise)return
 if(editor?.slot===slot)finishTyping()
 slot.gen++;slot.job?.cancel();slot.promise=null;slot.ready=false;slot.replaceChildren()
 for(const k of ['canvas','words','overlay','strokes','job'])slot[k]=null
 visibleSlots.delete(slot)
}
async function render(anchor){
 endPicture()
 if(!doc)return
 const token=++renderId,source=doc,n=page
 hideMenu();penPanel.hidden=true;metrics()
 const p=await source.getPage(n)
 if(token!==renderId)return
 const base=p.getViewport({scale:1}),oldSizes=new Map(slots.map(s=>[s.num,s.base]))
 const same=activeSlot?.source===source
 disposePages()
 const frag=document.createDocumentFragment()
 for(let i=continuous?1:n;i<=(continuous?source.numPages:n);i++){
 const s=el('div','');s.className='sheet';s.num=i;s.gen=0;s.source=source;s.base=i===n?base:same&&oldSizes.get(i)||base
 slots.push(s);frag.append(s)
 }
 scroller.style.setProperty('--magnification',scale)
 const cw=scroller.clientWidth,ch=scroller.clientHeight
 for(const s of slots)slotSize(s,cw,ch)
 scroller.classList.toggle('spread',spread&&!fullState);scroller.append(frag);queueRails();updateDrawing()
 const target=slots[continuous?n-1:0]
 focusSlot(target,false);manualUntil=performance.now()+220
 if(anchor){
 const s=slots[continuous?anchor.n-1:0]||target
 scroller.scrollTo(s.offsetLeft+anchor.fx*s.px-(anchor.centered?scroller.clientWidth/2:anchor.x),s.offsetTop+anchor.fy*s.offsetHeight-anchor.y)
 }else scroller.scrollTo(0,target.offsetTop-parseFloat(getComputedStyle(scroller).paddingTop))
 observer=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.target.isConnected){
 if(e.isIntersecting)loadSlot(e.target);else unloadSlot(e.target)
 }},{root:scroller,rootMargin:androidUI?'32% 0px':'70% 0px'})
 for(const s of slots)observer.observe(s)
 await loadSlot(target)
}
function go(n){
 if(!Number.isInteger(n)||n<1||n>doc.numPages){$('#page').value=page;return}
 clearTimeout(scrollTimer);page=n;current.page=n
 render();return save({type:'page',id:current.id,page})
}
scroller.addEventListener('pointerdown',e=>{
 const s=e.target.closest('.sheet')
 if(s?.ready&&!stroke&&!drag&&!gesture){manualUntil=performance.now()+250;focusSlot(s)}
},true)
scroller.addEventListener('scroll',()=>{
 if(scrollFrame||!continuous||!current)return
 scrollFrame=requestAnimationFrame(()=>{
 scrollFrame=0
 if(!activeSlot||rub||moving||stroke||drag||gesture||performance.now()<manualUntil)return
 const top=scroller.scrollTop+Math.min(100,scroller.clientHeight*.22)
 let lo=0,hi=slots.length-1
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(slots[mid].offsetTop<=top)lo=mid;else hi=mid-1}
 if(spread&&lo%2&&activeSlot!==slots[lo])lo--
 const prev=activeSlot;focusSlot(slots[lo])
 if(prev!==activeSlot&&Math.abs(prev.offsetTop-activeSlot.offsetTop)>scroller.clientHeight*3)unloadSlot(prev)
 })
})
function anchorAt(x,y){
 const r=scroller.getBoundingClientRect()
 const center=x==null
 if(center){const b=activeSlot.getBoundingClientRect();x=Math.max(b.left,Math.min(b.right,r.left+r.width/2));y=Math.max(b.top,Math.min(b.bottom-1,r.top+r.height/2))}
 const s=center?activeSlot:document.elementFromPoint(x,y)?.closest('.sheet')||activeSlot,b=s.getBoundingClientRect()
 return {n:s.num,x:x-r.left,y:y-r.top,fx:(x-b.left)/b.width,fy:(y-b.top)/b.height}
}
function zoomTo(z,at){
 if(!activeSlot||stroke||drag||editor)return
 const anchor=at||anchorAt();manualUntil=performance.now()+350
 scale=Math.min(4,Math.max(.25,Math.round(z*1000)/1000));metrics()
 clearTimeout(zoomTimer)
 scroller.style.setProperty('--magnification',scale)
 for(const s of visibleSlots){
 if(s.ready){s.words.style.transformOrigin='top left';s.words.style.transform='scale('+scale/(s.oldScale||Number(s.dataset.scale)||1)+')'}
 s.px=s.unitWidth*scale
 }
 const s=slots[continuous?anchor.n-1:0]||activeSlot
 s.px=s.unitWidth*scale
 const last=slots.at(-1);if(!spread)last.style.marginBottom=Math.max(0,scroller.clientHeight-last.unitWidth*scale*last.base.height/last.base.width-70)+'px'
 queueRails()
 scroller.scrollTo(s.offsetLeft+anchor.fx*s.px-anchor.x,s.offsetTop+anchor.fy*s.offsetHeight-anchor.y)
 zoomTimer=setTimeout(()=>{if(!gesture&&!stroke&&!drag&&!editor)refreshZoom()},170)
}
$('#prev').onclick=()=>go(page-1);$('#next').onclick=()=>go(page+1);$('#page').onchange=e=>go(+e.target.value)
$('#minus').onclick=()=>easeZoom(-.25);$('#plus').onclick=()=>easeZoom(.25)
$('#zoom').onclick=()=>{fitPage=false;scale=1;render()}

scroller.addEventListener('wheel',e=>{
 manualUntil=0
 if(!e.ctrlKey&&!e.metaKey)return
 e.preventDefault();if(activeSlot)wheelZoom(e,anchorAt(e.clientX,e.clientY))
},{passive:false})
let pinchFrame=0,pinchTarget,preview
// During touch zoom composite the rendered sheets. Resize the document once on release.
function clearPreview(){
 if(!preview)return
 for(const {s} of preview.pages){s.style.removeProperty('transform');s.style.removeProperty('transform-origin');s.style.removeProperty('will-change')}
 preview=null
}
function startPreview(at){
 clearPreview();clearTimeout(zoomTimer)
 if(spread||!activeSlot)return
 const r=scroller.getBoundingClientRect()
 const origin=slots[continuous?at.n-1:0]||activeSlot
 const pages=[]
 for(const s of visibleSlots){
  if(!s.ready)continue
  const b=s.getBoundingClientRect()
  pages.push({s,x:b.left-r.left,y:b.top-r.top,w:b.width,h:b.height})
 }
 const base=pages.find(p=>p.s===origin)
 if(!base)return
 preview={pages,base,viewport:r.width,top:parseFloat(getComputedStyle(scroller).paddingTop)}
 for(const {s} of pages){s.style.transformOrigin='0 0';s.style.willChange='transform'}
}
function previewZoom(z,at){
 if(!preview)return zoomTo(z,at)
 const {pages,base,viewport,top}=preview
 const target=Math.max(.25,Math.min(4,z)),ratio=target/scale
 const width=base.w*ratio
 const x=width<=viewport-8?(viewport-width)/2:Math.min(4,Math.max(viewport-width-4,at.x-at.fx*width))
 let y=at.y-at.fy*base.h*ratio
 if(!continuous||base.s.num===1)y=Math.min(top,y)
 for(const p of pages){
  const gap=(p.s.num-base.s.num)*9
  const dx=x+(p.x-base.x)*ratio-p.x,dy=y+(p.y-base.y-gap)*ratio+gap-p.y
  p.s.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+ratio+')'
 }
 const label=Math.round(target*100)+'%'
 if(percent.textContent!==label)percent.textContent=label
}
function commitPreview(z,at){
 clearPreview();zoomTo(z,at)
}

function refreshZoom(){
 for(const s of visibleSlots){
  if(fingerSelection?.slot===s||!s.ready||s.oldScale===scale||!s.isConnected)continue
  if(!getSelection().isCollapsed&&s.words.contains(getSelection().anchorNode))continue
  s.promise=null;s.job?.cancel();loadSlot(s)
 }
}
function pinchInfo(t){
 const [a,b]=t
 return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
}
scroller.addEventListener('touchstart',e=>{
 if(ipadUI&&(stroke?.pencil||Array.from(e.changedTouches).some(t=>t.touchType==='stylus'&&writing))){e.preventDefault();return}
 manualUntil=0
 if(e.touches.length!==2||!activeSlot)return
 e.preventDefault();resetEdit();cancelPen();drag=null;overlay()
 cancelAnimationFrame(tapZoom);clearPreview();stopZoomTween();const f=pinchInfo(e.touches);gesture={...f,scale,anchor:anchorAt(f.x,f.y)};startPreview(gesture.anchor)
},{passive:false})
scroller.addEventListener('touchmove',e=>{
 if(!gesture||e.touches.length!==2)return
 e.preventDefault();const f=pinchInfo(e.touches)
 pinchTarget={z:gesture.scale*f.d/Math.max(1,gesture.d),anchor:{...gesture.anchor,x:gesture.anchor.x+f.x-gesture.x,y:gesture.anchor.y+f.y-gesture.y}}
 if(!pinchFrame)pinchFrame=requestAnimationFrame(()=>{pinchFrame=0;if(gesture&&pinchTarget)previewZoom(pinchTarget.z,pinchTarget.anchor)})
},{passive:false})
function endGesture(e){
 if(!gesture||e.touches.length>=2)return
 cancelAnimationFrame(pinchFrame);pinchFrame=0;if(pinchTarget)commitPreview(pinchTarget.z,pinchTarget.anchor);else clearPreview();pinchTarget=null;gesture=null
}
scroller.addEventListener('touchend',endGesture);scroller.addEventListener('touchcancel',endGesture)
function switchMode(){
 spread=false;syncBookButton()
 continuous=!continuous;localStorage.pagesMode=continuous?'continuous':'single';updateMode();render()
}
function updateMode(){commands.get('flow').classList.toggle('on',continuous);commands.get('flow').setAttribute('aria-pressed',String(continuous))}
updateMode()

const zoomPanel=el('div',''),slider=el('input','')
zoomPanel.id='zoomPanel';zoomPanel.hidden=true;$('#reader').append(zoomPanel)
slider.type='range';slider.min='25';slider.max='400';slider.step='1';slider.ariaLabel='Zoom percentage'
slider.oninput=()=>zoomTo(Number(slider.value)/100)
zoomPanel.append(slider,actions(...[25,50,75,100,150,200].map(n=>button(n+'%',()=>{zoomTo(n/100);zoomPanel.hidden=true}))))
percent.tabIndex=0;percent.setAttribute('role','button');percent.title='Set zoom level'
percent.onclick=()=>{slider.value=Math.round(scale*100);zoomPanel.hidden=!zoomPanel.hidden}
percent.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();percent.click()}}
document.addEventListener('pointerdown',e=>{if(!zoomPanel.contains(e.target)&&e.target!==percent)zoomPanel.hidden=true},true)
bar.addEventListener('wheel',e=>{
 if(!activeSlot)return
 e.preventDefault();wheelZoom(e,anchorAt())
},{passive:false})
bar.addEventListener('touchstart',e=>{
 if(e.touches.length===2&&activeSlot){
  e.preventDefault();cancelAnimationFrame(tapZoom);clearPreview();stopZoomTween()
  gesture={...pinchInfo(e.touches),scale,anchor:anchorAt()};startPreview(gesture.anchor)
 }
},{passive:false})
bar.addEventListener('touchmove',e=>{
 if(!gesture||e.touches.length!==2)return
 e.preventDefault()
 pinchTarget={z:gesture.scale*pinchInfo(e.touches).d/Math.max(1,gesture.d),anchor:gesture.anchor}
 if(!pinchFrame)pinchFrame=requestAnimationFrame(()=>{pinchFrame=0;if(gesture&&pinchTarget)previewZoom(pinchTarget.z,pinchTarget.anchor)})
},{passive:false})
bar.addEventListener('touchend',endGesture);bar.addEventListener('touchcancel',endGesture)

let zoomFrame=0,goal=0,railFrame=0
function stopZoomTween(){cancelAnimationFrame(zoomFrame);zoomFrame=0;goal=0}
function easeZoom(delta,anchor){
 if(!activeSlot||gesture)return
 anchor??=anchorAt()
 const dest=Math.min(4,Math.max(.25,(goal||scale)+delta)),start=performance.now(),from=scale
 stopZoomTween();goal=dest
 function step(now){
  const k=clamp((now-start)/185)
  zoomTo(from+(dest-from)*(1-(1-k)**3),anchor)
  if(k<1)zoomFrame=requestAnimationFrame(step)
  else stopZoomTween()
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)step(start+190)
 else zoomFrame=requestAnimationFrame(step)
}
function wheelZoom(e,anchor){
 const base=goal||scale
 easeZoom(base*(Math.exp(-e.deltaY*.005)-1),anchor)
}
const scrollRails=['vertical','horizontal'].map((dir,index)=>{
 const track=el('div',''),thumb=el('span','')
 if(androidUI&&!wideTabs)track.classList.add('phoneRail')
 track.id=dir+'Scroll';track.classList.add('scrollRail');track.tabIndex=0
 track.setAttribute('role','scrollbar');track.setAttribute('aria-controls','scroll')
 track.setAttribute('aria-orientation',dir);track.ariaLabel=dir+' scrolling'
 track.append(thumb);desk.append(track)
 const prop=index?'scrollLeft':'scrollTop',axis=index?'clientX':'clientY'
 const client=index?'clientWidth':'clientHeight',extent=index?'scrollWidth':'scrollHeight'
 let max=0,length=0,offset=0
 function draw(){
  max=scroller[extent]-scroller[client]
  track.hidden=!current||max<=1
  if(track.hidden)return
  const size=track[client],width=Math.max(32,Math.round(size*scroller[client]/scroller[extent]))
  length=Math.max(1,size-width)
  thumb.style[index?'width':'height']=width+'px'
  offset=Math.round(length*clamp(scroller[prop]/max))
  thumb.style.transform=(index?'translateX(':'translateY(')+offset+'px)'
  track.setAttribute('aria-valuenow',Math.round(offset/length*100))
 }
 track.onpointerdown=e=>{
  if(e.button!==0||!max)return
  e.preventDefault();track.setPointerCapture(e.pointerId)
  track.classList.add('dragging')
  const origin=track.getBoundingClientRect()[index?'left':'top']
  const grab=e.target===thumb?e[axis]-origin-offset:(track[client]-length)/2
  track.onpointermove=t=>{if(track.hasPointerCapture(t.pointerId)){manualUntil=0;scroller[prop]=max*clamp((t[axis]-origin-grab)/length);draw()}}
  track.onpointermove(e)
 }
 track.onlostpointercapture=track.onpointercancel=track.onpointerup=()=>{
  track.classList.remove('dragging')
  track.onpointermove=null
 }
 track.onkeydown=e=>{
  const d={ArrowLeft:-50,ArrowRight:50,ArrowUp:-50,ArrowDown:50,Home:-max,End:max,PageUp:-scroller[client],PageDown:scroller[client]}[e.key]
  if(d!==undefined){e.preventDefault();e.stopPropagation();scroller[prop]+=d}
 }
 return draw
})
function queueRails(){if(!railFrame)railFrame=requestAnimationFrame(()=>{railFrame=0;scrollRails.forEach(f=>f())})}
scroller.addEventListener('scroll',queueRails,{passive:true})
new ResizeObserver(queueRails).observe(scroller)

// Library and reader share a strip of open documents.
const opened=new Map(),strip=el('div',''),fileTabs=el('div','')
strip.id='documents';fileTabs.id='docTabs';fileTabs.ariaLabel='Open PDFs'
const addTab=button('＋',()=>$('#back').click())
addTab.id='addTab';addTab.title=addTab.ariaLabel='Open another PDF from the library'
strip.append(fileTabs,addTab)
const topBar=$('#reader>header')
function toolButton(id,label,fn){
 const b=button('',fn);b.id=id;b.title=b.ariaLabel=label;return b
}
paths.moon='M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z'
paths.sun='M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1'
paths.fold='M5 15l7-7 7 7'
paths.unfold='M5 9l7 7 7-7'
function themeButton(id){return toolButton(id,'Interface theme',()=>{
 localStorage.lumosUI=localStorage.lumosUI==='dark'?'light':'dark';themeUI()
})}
const uiSwitches=[themeButton('uiMode'),themeButton('libraryMode'),themeButton('loginMode')]
const fold=toolButton('fold','Hide ribbon',()=>toggleRibbon(!tools.hidden))
topBar.append(uiSwitches[0],fold)
$('#library article header').append(uiSwitches[1])
$('#login').append(uiSwitches[2])
function themeUI(){
 if(!localStorage.lumosUI)localStorage.lumosUI='dark'
 const dark=localStorage.lumosUI==='dark'
 document.documentElement.classList.toggle('darkUI',dark)
 for(const b of uiSwitches){
 b.className='themeSwitch';b.title=b.ariaLabel=dark?'Switch to light mode':'Switch to dark mode'
 b.replaceChildren(icon(dark?'sun':'moon'))
 b.setAttribute('aria-pressed',String(dark))
 }
}
function toggleRibbon(hidden){
 tools.hidden=hidden;localStorage.foldRibbon=hidden?'1':'0'
 fold.title=fold.ariaLabel=hidden?'Show ribbon':'Hide ribbon'
 fold.setAttribute('aria-expanded',String(!hidden));fold.replaceChildren(icon(hidden?'unfold':'fold'))
 penPanel.hidden=true
 if(current&&fitPage&&activeSlot)render(anchorAt())
}
themeUI();toggleRibbon(localStorage.foldRibbon==='1')
tabs.addEventListener('click',e=>{if(tools.hidden&&e.target.closest('button'))toggleRibbon(false)})
function drawTabs(){
 fileTabs.replaceChildren()
 strip.hidden=!opened.size;addTab.hidden=!current
 if(current)(androidUI?$('#phoneTitle'):$('#name')).after(strip)
 else $('#librarySearchAction').after(strip)
 for(const t of opened.values()){
 const row=el('div',''),b=button(t.book.title,()=>openBook(t.book)),x=button('×',()=>closeBook(t))
 row.className='docTab';row.classList.toggle('chosen',current===t.book)
 b.title=t.book.title;b.setAttribute('aria-pressed',String(current===t.book))
 x.title=x.ariaLabel='Close '+t.book.title;row.append(b,x);fileTabs.append(row)
 }
 fileTabs.querySelector('.chosen')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function parkBook(){
 cancelPlacement()
 if(!current)return
 const t=opened.get(current.id)
 if(scrollTimer&&current.page===page){clearTimeout(scrollTimer);scrollTimer=0;save({type:'page',id:current.id,page})}
 if(activeSlot){
 const r=activeSlot.getBoundingClientRect(),s=scroller.getBoundingClientRect()
 t.anchor={n:page,x:0,y:0,fx:(s.left-r.left)/r.width,fy:(s.top-r.top)/r.height}
 }
 Object.assign(t,{page,scale,fitPage})
 getSelection().removeAllRanges();hideMenu();findBox.hidden=true
 zoomPanel.hidden=true;renderId++;disposePages();setMarker(false)
 current=null;doc=null;task=null
}
function openingZoom(inches){
 if(!(inches>0))return 1
 // Scale approximately inversely with diagonal, rounded to 5% steps.
 return Math.min(1,Math.max(.5,Math.round(270/inches)/20))
}
async function openBook(b){
 if(loading||b===current)return
 loading=true
 try{
 let t=opened.get(b.id)
 if(!t){
 const diagonal=desktopUI?nativeCall('panelInches').catch(()=>0):0
 const bytes=ipadUI?await ipadBookBytes(b):await api('pdf?id='+b.id)
 const job=pdf.getDocument(options(bytes))
 let source
 try{source=await job.promise}catch(err){job.destroy();throw err}
 t={book:b,original:source,stamp:'[]',doc:source,task:job,page:Math.max(1,Math.min(Number.isInteger(b.page)?b.page:1,source.numPages)),scale:openingZoom(await diagonal),fitPage:false,find:newFind()}
 opened.set(b.id,t)
 }
 try{await applyNative(t,false)}catch(err){
 if(!ipadUI)throw err
 toast('Showing the original PDF. Synced text edits could not load: '+err.message)
}
 parkBook()
 resetReading();rememberBook(b);current=b;doc=t.doc;task=t.task;page=t.page;scale=t.scale;fitPage=t.fitPage
 $('#name').textContent=b.title;$('#pages').textContent='/ '+doc.numPages;$('#page').max=doc.numPages
 $('#library').hidden=true;$('#reader').hidden=false
 drawTabs();updateFind(t.find);$('#marks').textContent='Annotations'
 await render(t.anchor)
 if(androidUI&&current===b&&!matchMedia("(prefers-reduced-motion: reduce)").matches)scroller.animate([{opacity:.25,transform:"translateY(7px)"},{opacity:1,transform:"translateY(0)"}],{duration:185,easing:"ease-out"})
 }finally{loading=false}
}
function library(){
 if(loading)return
 parkBook();$('#reader').hidden=true;$('#library').hidden=false;drawTabs();draw()
}
$('#back').onclick=library
async function closeBook(t){
 if(loading)return
 const live=t.book===current,idx=[...opened.values()].indexOf(t)
 if(live)parkBook()
 opened.delete(t.book.id);t.find.job++;t.preview?.destroy();t.muDoc?.destroy();t.legacyJob?.destroy();t.task.destroy()
 if(live&&opened.size)await openBook([...opened.values()][Math.max(0,idx-1)].book)
 else if(live)library()
 else{drawTabs();if(!current)draw()}
}
// Each search result stores the exact character intervals in PDF.js text runs.
function newFind(){return {term:'',hits:[],byPage:new Map(),at:-1,open:false,job:0,progress:0}}
const findBox=el('div',''),findText=el('input',''),countText=el('span','')
findBox.id='findBox';findBox.hidden=true;findBox.setAttribute('role','search')
findText.id='findText';findText.placeholder='Find in PDF';findText.ariaLabel='Find in PDF'
countText.id='findCount';countText.setAttribute('aria-live','polite')
const findPrev=toolButton('findPrev','Previous match (Shift + Enter)',()=>stepFind(-1))
const findNext=toolButton('findNext','Next match (Enter)',()=>stepFind(1))
const findClose=toolButton('findClose','Close search',closeFind)
findPrev.textContent='↑';findNext.textContent='↓';findClose.textContent='×'
findBox.append(findText,countText,findPrev,findNext,findClose);$('#desk').append(findBox)
function activeFind(){return opened.get(current?.id)?.find}
function updateFind(f){
 if(activeFind()!==f)return
 findBox.hidden=!f.open
 if(document.activeElement!==findText)findText.value=f.term
 const total=f.hits.length
 countText.textContent=total?(f.at+1)+' / '+total+(f.progress?'…':''):f.progress?'p. '+f.progress:f.term?'No matches':''
 findPrev.disabled=findNext.disabled=!total
}
function closeFind(){
 const t=opened.get(current?.id);if(!t)return
 t.find.job++;t.find=newFind();findText.value='';updateFind(t.find);repaint()
}
$('#find').onclick=()=>{
 const f=activeFind();if(!f)return
 f.open=true;updateFind(f);findText.focus();findText.select()
}
function scanRuns(content,term){
 const runs=[],found=[]
 let line='',prev,index=-1
 for(const item of content.items){
 if(!item.str)continue
 index++
 if(prev&&!/\s$/.test(line)&&!/^\s/.test(item.str)){
 const gap=item.transform[4]-prev.transform[4]-prev.width
 if(prev.hasEOL||Math.abs(item.transform[5]-prev.transform[5])>Math.max(2,item.height*.5)||gap>Math.max(.8,item.height*.15))line+=' '
 }
 runs.push({start:line.length,end:line.length+item.str.length,index})
 line+=item.str;prev=item
 }
 const escaped=term.trim().split(/\s+/).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s+')
 const re=new RegExp(escaped,'giu')
 let k=0
 for(const match of line.matchAll(re)){
 const start=match.index,end=start+match[0].length,parts=[]
 while(k<runs.length&&runs[k].end<=start)k++
 for(let j=k;j<runs.length&&runs[j].start<end;j++){
 const r=runs[j];parts.push([r.index,Math.max(0,start-r.start),Math.min(end,r.end)-r.start])
 }
 if(parts.length)found.push(parts)
 }
 return found
}
function paintMatches(s){
 if(!s?.ready||!s.words)return
 s.querySelector('.matchLayer')?.remove()
 const f=activeFind(),hits=f?.byPage.get(s.num)
 if(!hits?.length)return
 const layer=el('div','');layer.className='matchLayer'
 const box=s.getBoundingClientRect()
 for(const item of hits)for(const [i,begin,end] of item.parts){
 const span=s.words.children[i]
 const node=(span?.dataset.run===String(i)?span:s.words.querySelector('[data-run="'+i+'"]'))?.firstChild
 if(!node||end>node.length)continue
 const r=document.createRange();r.setStart(node,begin);r.setEnd(node,end)
 for(const b of r.getClientRects()){
 const m=el('span','');m.dataset.result=item.id;m.classList.toggle('currentMatch',item.id===f.at)
 Object.assign(m.style,{left:(b.left-box.left)/box.width*100+'%',top:(b.top-box.top)/box.height*100+'%',width:b.width/box.width*100+'%',height:b.height/box.height*100+'%'})
 layer.append(m)
 }}
 s.append(layer)
}
function repaint(){for(const s of visibleSlots)paintMatches(s)}
async function jumpMatch(f,i){
 if(!f.hits.length||activeFind()!==f)return
 f.at=(i+f.hits.length)%f.hits.length
 const hit=f.hits[f.at];updateFind(f)
 if(hit.page!==page){
 if(continuous){
 const s=slots[hit.page-1];if(!s)return
 focusSlot(s);manualUntil=performance.now()+400;scroller.scrollTop=s.offsetTop-14
 await loadSlot(s)
 }else{page=hit.page;rememberPage();await render()}
 }else if(activeSlot)await loadSlot(activeSlot)
 if(activeFind()!==f||f.hits[f.at]!==hit)return
 repaint()
 const mark=activeSlot?.querySelector('.currentMatch')
 if(!mark)return
 const r=mark.getBoundingClientRect(),view=scroller.getBoundingClientRect()
 manualUntil=performance.now()+400
 scroller.scrollBy(r.left+r.width/2-view.left-view.width/2,r.top+r.height/2-view.top-view.height/2)
}
async function runFind(){
 const f=activeFind(),source=doc,term=findText.value.trim()
 if(!f)return
 const token=++f.job
 f.term=term;f.hits=[];f.at=-1;f.byPage.clear();f.progress=0;updateFind(f);repaint()
 if(!term)return
 try{
 for(let n=1;n<=source.numPages;n++){
 if(token!==f.job)return
 f.progress=n;updateFind(f)
 const content=await (await source.getPage(n)).getTextContent()
 if(token!==f.job)return
 const hits=scanRuns(content,term).map(parts=>{
 const hit={id:f.hits.length,page:n,parts};f.hits.push(hit);return hit})
 if(!hits.length)continue
 f.byPage.set(n,hits)
 if(f.at===-1){if(activeFind()===f)await jumpMatch(f,0);else f.at=0}
 else if(activeFind()===f)paintMatches(slots[continuous?n-1:0])
 }
 }catch(err){if(token===f.job&&activeFind()===f)toast(err.message)}
 finally{if(token===f.job){f.progress=0;updateFind(f)}}
}
function stepFind(dir){
 const f=activeFind()
 if(!f)return
 if(f.term!==findText.value.trim())return runFind()
 return jumpMatch(f,f.at+dir)
}
let typeTimer
findText.oninput=()=>{
 clearTimeout(typeTimer)
 const f=activeFind();if(!f)return;f.job++
 typeTimer=setTimeout(()=>{if(activeFind()===f)runFind()},180)
}
findText.onkeydown=e=>{
 if(e.key==='Enter'){e.preventDefault();clearTimeout(typeTimer);stepFind(e.shiftKey?-1:1)}
}
document.addEventListener('keydown',e=>{
 if(!current||dialog.open||colorDialog.open)return
 if(e.key==='Escape'&&!findBox.hidden)closeFind()
 if(e.key==='F3'){e.preventDefault();if(findBox.hidden)$('#find').click();else stepFind(e.shiftKey?-1:1)}
})
// Full screen uses the entire display, independently of normal fit and zoom.
const readerRoot=$('#reader')
let fullState=null,resizeFrame,restoreAnchor=null,restoreTimer
const fullButton=toolButton('fullDisplay','Full screen (Esc to exit)',enterDisplay)
fullButton.append(icon('fit'))
if(!androidUI)fold.before(fullButton)
const quickTools=el('div','')
quickTools.id='quickTools';quickTools.setAttribute('role','toolbar');quickTools.ariaLabel='Fullscreen annotations'
for(const [id,label,key] of [['select','Select','select'],['marker','Highlight','marker']]){
 const b=button(label,()=>commands.get(id).click())
 b.id='quick'+label;b.prepend(icon(key));b.onmousedown=e=>e.preventDefault()
 quickTools.append(b)
}
desk.append(quickTools)
function refreshQuickTools(){
 if(!document.getElementById('quickTools'))return
 $('#quickSelect').setAttribute('aria-pressed',String(!marker&&!writing&&!textTool))
 $('#quickHighlight').setAttribute('aria-pressed',String((marker||textTool==='Highlight')&&!picking))
 quickTools.style.setProperty('--quickColor',color)
}
function displayAnchor(){
 if(!activeSlot)return
 const s=scroller.getBoundingClientRect(),b=activeSlot.getBoundingClientRect()
 return {n:page,x:0,y:0,fx:(s.left-b.left)/b.width,fy:(s.top-b.top)/b.height}
}
function screenAnchor(){
 if(!activeSlot)return
 const a=displayAnchor(),b=activeSlot.getBoundingClientRect()
 return {...a,fx:clamp(a.fx+scroller.clientWidth/(2*b.width)),fy:Math.max(0,a.fy),centered:true}
}
function reflowDisplay(){
 cancelAnimationFrame(resizeFrame)
 resizeFrame=requestAnimationFrame(()=>{
 if(!doc)return
 if(fullState){
 const state=fullState
 state.width=scroller.clientWidth
 state.lastView??=screenAnchor()
 render(state.lastView)
 }else render(restoreAnchor||displayAnchor())
 })
}
async function enterDisplay(){
 if((androidUI&&!desktopUI)||!current||fullState)return
 if(dialog.open)close()
 clearTimeout(restoreTimer);restoreAnchor=null
 if(eraseMode)setMarker(false);stopZoomTween();clearTimeout(zoomTimer)
 const state={scale,fitPage,lastView:screenAnchor()}
 fullState=state
 desk.append(menu);refreshQuickTools()
 modeUI('');hideMenu();zoomPanel.hidden=true;penPanel.hidden=true
 readerRoot.classList.add('immersive')
 fitPage=false
 try{
 if(document.fullscreenEnabled)await readerRoot.requestFullscreen({navigationUI:'hide'})
 }catch(err){
 if(fullState===state)toast('Browser full screen unavailable. Using the full window.')
 }
 if(fullState===state){
 reflowDisplay()

 }
}
function normalDisplay(){
 if(!fullState)return
 const state=fullState
 closeDrawingMenu();hideMenu();document.body.append(menu);if(colorDialog.open)colorDialog.close()
 stopZoomTween();clearTimeout(zoomTimer)
 restoreAnchor=state.exitAnchor||state.lastView||screenAnchor()
 fullState=null;scale=state.scale;fitPage=state.fitPage
 readerRoot.classList.remove('immersive')
 reflowDisplay()
 restoreTimer=setTimeout(()=>{restoreAnchor=null},450)
}
scroller.addEventListener('scroll',()=>{
 if(fullState&&document.fullscreenElement===readerRoot&&activeSlot?.isConnected&&scroller.clientWidth===fullState.width)fullState.lastView=screenAnchor()
})
async function exitDisplay(){
 if(fullState)fullState.exitAnchor=screenAnchor()
 if(document.fullscreenElement===readerRoot)await document.exitFullscreen()
 normalDisplay()
}
document.addEventListener('fullscreenchange',()=>{
 if(document.fullscreenElement===readerRoot){if(fullState)reflowDisplay();else document.exitFullscreen()}
 else normalDisplay()
})
document.addEventListener('keydown',e=>{
 if(fullState&&e.key==='Escape'&&!colorDialog.open&&!editor){
 e.stopImmediatePropagation();e.preventDefault();exitDisplay()
 }
},true)
let lastTap=0
scroller.addEventListener('pointerup',e=>{
 if(eraseMode||!fullState||e.pointerType!=='touch'||gesture||writing||marker)return
 const now=performance.now()
 if(now-lastTap<310)exitDisplay()
 lastTap=now
})
window.onresize=()=>{if(editor){positionEditor();return}reflowDisplay()}


// All coordinates saved in the library are page-relative.
let eraseMode='',rub=null,moving=null,chosenMark=null
const eraseModes=el('div','')
eraseModes.id='eraseModes';eraseModes.hidden=true
readerRoot.append(eraseModes)
const eraseButton=commands.get('eraser')
function openEraser(){
 if(!eraseModes.hidden){eraseModes.hidden=true;return}
 const activateOnly=!eraseMode
 hideMenu();penPanel.hidden=true
 const box=eraseButton.getBoundingClientRect()
 eraseModes.replaceChildren()
 for(const [mode,title] of [['stroke','Stroke eraser'],['regular','Regular eraser']]){
 const item=button(title,()=>{
 setMarker(false);getSelection().removeAllRanges();eraseMode=mode;localStorage.lastEraser=mode;eraseModes.hidden=true
 eraseButton.classList.add('on');eraseButton.setAttribute('aria-pressed','true')
 if(!androidUI)eraseButton.lastChild.textContent=(mode==='regular'?'Regular':'Stroke')+' ▾'
 commands.get('select').classList.remove('on')
 scroller.classList.add('erasing');updateDrawing();showDrawingState()
 })
 if(androidUI)item.prepend(icon(mode==='stroke'?'strokeErase':'eraser'))
 item.dataset.mode=mode;item.setAttribute('aria-pressed',String(eraseMode===mode));eraseModes.append(item)
 }
 if(activateOnly){
  const remembered=localStorage.lastEraser==='regular'?'regular':'stroke'
  eraseModes.querySelector('[data-mode="'+remembered+'"]').click()
  return
 }
 eraseModes.hidden=false
 eraseModes.style.left=Math.max(4,Math.min(innerWidth-eraseModes.offsetWidth-6,box.left))+'px'
 eraseModes.style.top=box.bottom+5+'px'
}
function stopErasing(){
 eraseMode='';eraseModes.hidden=true
 eraseButton.classList.remove('on');eraseButton.setAttribute('aria-pressed','false')
 eraseButton.lastChild.textContent=androidUI?'Eraser':'Eraser ▾'
 scroller.classList.remove('erasing')
}
document.addEventListener('pointerdown',e=>{
 if(!drawPop.contains(e.target)&&!colorDialog.contains(e.target)&&!eraseButton.contains(e.target)&&!eraseModes.contains(e.target))eraseModes.hidden=true
},true)
function removeEvent(m){return {type:'erase',id:m.id,mark:m.mark,page:m.page}}
async function commitGroup(events){
 if(!events.length)return
 await api('event',JSON.stringify(events));await sync()
}
function saveRub(session){
 const book=session.book
 return queued(async()=>{
 const before=[],after=[]
 for(const item of session.items){
 if(!item.changed||book.marks.get(item.m.mark)!==item.m)continue
 const {m,parts}=item
 before.push(m)
 if(!parts.length)after.push(removeEvent(m))
 for(let i=0;i<parts.length;i++){
 const changed={...m,points:parts[i],mark:i?uuid():m.mark}
 if(i)delete changed.pdfRef
 after.push(changed)
 if(i)before.push(removeEvent(changed))
 }
 }
 if(!after.length)return
 await commitGroup(after)
 recordEdit({id:book.id,batch:before,after})
 })
}
function removeSelected(m){
 hideMenu()
 if(current?.marks.get(m.mark)===m)return save(removeEvent(m))
}
function labelFor(m){
 return m.type==='note'?(m.kind==='bookmark'?'Bookmark':m.kind==='comment'?'Comment':'Note'):m.style==='Pen'?'Ink':m.style==='Strike'?'Strikethrough':m.style||'Highlight'
}
function changeColor(m,c){
 if(['Highlight','Underline','Strike'].includes(m.style)){rememberColor(m.style,c);updateTools()}
 if(current?.marks.get(m.mark)===m&&c!==m.color)return save({...m,color:c})
}
function clearPicked(){
 chosenMark=null
 for(const n of document.querySelectorAll('.pickedMark'))n.classList.remove('pickedMark')
}
function pickMark(slot,m,e,hits=[m]){
 clearPicked();chosenMark=m
 const nodes=[...slot.querySelectorAll('[data-mark],path[data-id]')].filter(n=>n.dataset.mark===m.mark||n.dataset.id===m.mark)
 nodes.forEach(n=>n.classList.add('pickedMark'))
 const title=el('strong',labelFor(m)+' color')
 const choose=async c=>{hideMenu();await changeColor(m,c)}
 const controls=actions()
 if(m.style==='Pen'){
 const move=button('Move',()=>{menu.hidden=true;toast('Drag the selected ink to move it.')})
 move.id='moveInk';controls.append(move)
 }
 if(m.pdfRef&&m.parts)controls.append(button('Edit',()=>editPdfMarkup(m)))
 const del=button('Delete',()=>removeSelected(m));del.className='deleteMark';controls.append(del)
 if(m.kind==='image'){controls.prepend(button('Edit image',()=>editPicture(slot,m)));menu.replaceChildren(el('strong','Image'),controls)}
 else menu.replaceChildren(title,colors(m.color||'#ffdf38',choose),controls)
 if(hits.length>1){
 const next=button('Next overlapping mark · '+(hits.indexOf(m)+1)+' / '+hits.length,()=>pickMark(slot,hits[(hits.indexOf(m)+1)%hits.length],e,hits))
 next.className='cycleMarks';menu.append(next)
 }
 menu.hidden=false
 if(window.LumosAndroid&&m.style!=='Pen')holdPalette()
 const left=e.clientX+12+menu.offsetWidth<innerWidth?e.clientX+12:e.clientX-menu.offsetWidth-12
 menu.style.left=Math.max(6,Math.min(left,innerWidth-menu.offsetWidth-6))+'px'
 menu.style.top=Math.max(6,Math.min(e.clientY+6,innerHeight-menu.offsetHeight-6))+'px'
}
function inkAt(slot,e){
 if(annotationsOff)return []
 const r=slot.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
 const hits=[]
 for(const path of [...slot.strokes.children].reverse()){
 const m=current.marks.get(path.dataset.id)
 if(!m)continue
 const tolerance=(e.pointerType==='touch'?8:4)+m.weight*r.width/slot.base.width/2
 const box=path.getBoundingClientRect()
 if(e.clientX<box.left-tolerance||e.clientX>box.right+tolerance||e.clientY<box.top-tolerance||e.clientY>box.bottom+tolerance)continue
 const points=m.points
 for(let i=0;i<points.length;i+=2){
 const a=points[i]*r.width/10000,b=points[i+1]*r.height/10000
 const u=(points[i+2]??points[i])*r.width/10000-a,v=(points[i+3]??points[i+1])*r.height/10000-b
 const t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v||1))
 if(Math.hypot(x-a-t*u,y-b-t*v)<=tolerance){hits.push(m);break}
 }
 }
 return hits
}
function marksAt(slot,e){
 if(annotationsOff)return []
 const hits=[...objectHits(slot,e),...inkAt(slot,e)]
 for(const node of [...slot.overlay.children].reverse()){
 const r=node.getBoundingClientRect(),m=current.marks.get(node.dataset.mark)
 const pad=r.height<7?3:0
 if(m&&!hits.includes(m)&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-pad&&e.clientY<=r.bottom+pad)hits.push(m)
 }
 return hits
}
function selectAnnotation(slot,e){
 const hits=marksAt(slot,e)
 if(hits.length)pickMark(slot,hits[0],e,hits)
}
document.addEventListener('keydown',e=>{
 if(chosenMark&&e.key==='Delete'&&!dialog.open&&!colorDialog.open&&!e.target.matches('input,textarea')){
 e.preventDefault();removeSelected(chosenMark)
 }
})
// Clip every intersected line segment against a disk, including long gaps
// between pointer samples. Each surviving run is an independent stroke.
function cutDisk(points,x,y,r,sx,sy,whole){
 const runs=[]
 let part=[],cut=false
 const inside=(x1,y1)=>Math.hypot(x1*sx-x,y1*sy-y)<r
 if(points.length===2)return inside(...points)?[]:null
 const flush=()=>{if(part.length)runs.push(part);part=[]}
 function append(a,b){
 const u=Math.round(a),v=Math.round(b)
 if(part.at(-2)!==u||part.at(-1)!==v)part.push(u,v)
 }
 for(let i=2;i<points.length;i+=2){
 const a=points[i-2],b=points[i-1],c=points[i],d=points[i+1]
 const dx=(c-a)*sx,dy=(d-b)*sy,ox=a*sx-x,oy=b*sy-y
 const len=dx*dx+dy*dy,proj=-(ox*dx+oy*dy)
 const det=proj*proj-len*(ox*ox+oy*oy-r*r)
 let lo=0,hi=0
 if(det>0){const t=Math.sqrt(det);lo=clamp((proj-t)/len);hi=clamp((proj+t)/len)}
 else if(!len&&inside(a,b))hi=1
 if(hi<=lo){append(a,b);append(c,d);continue}
 if(whole)return []
 cut=true
 if(lo>0){append(a,b);append(a+(c-a)*lo,b+(d-b)*lo)}
 flush()
 if(hi<1){append(a+(c-a)*hi,b+(d-b)*hi);append(c,d)}
 }
 flush()
 return cut?runs:null
}
function eraseSample(e){
 const {bounds,slot,items,mode}=rub
 const x=e.clientX-bounds.left,y=e.clientY-bounds.top
 const [px,py]=rub.last||[x,y]
 const steps=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)/5))
 for(const item of items){
 if(!item.parts.length)continue
 const {box,radius}=item
 if(Math.max(px,x)<box.left-radius||Math.min(px,x)>box.right+radius||Math.max(py,y)<box.top-radius||Math.min(py,y)>box.bottom+radius)continue
 let redraw=false
 for(let j=1;j<=steps&&item.parts.length;j++){
 const cx=px+(x-px)*j/steps,cy=py+(y-py)*j/steps
 const next=[]
 for(const pts of item.parts){
 const pieces=cutDisk(pts,cx,cy,radius,bounds.width/10000,bounds.height/10000,mode==='stroke')
 if(pieces===null)next.push(pts)
 else{redraw=true;next.push(...pieces)}
 }
 item.parts=next
 }
 if(redraw){
 item.changed=true
 item.path.setAttribute('d',item.parts.map(pts=>inkCurve(item.m,pts,slot.base.width,slot.base.height)).join(' '))
 }
 }
 rub.last=[x,y]
}
function beginErase(slot,e){
 const bounds=slot.getBoundingClientRect(),items=[]
 for(const path of slot.strokes.children){
 const m=current.marks.get(path.dataset.id)||saving.get(path.dataset.id)
 if(!m)continue
 const b=path.getBoundingClientRect()
 const box={left:b.left-bounds.left,right:b.right-bounds.left,top:b.top-bounds.top,bottom:b.bottom-bounds.top}
 items.push({m,path,box,parts:[m.points],radius:10+m.weight*bounds.width/slot.base.width/2})
 }
 rub={slot,bounds,items,book:current,mode:eraseMode,pointer:e.pointerId};eraseSample(e)
}
function moveSample(e){
 const {m,path,bounds,start,slot,limits}=moving
 const dx=Math.round(10000*(e.clientX-start[0])/bounds.width),dy=Math.round(10000*(e.clientY-start[1])/bounds.height)
 moving.x=Math.max(-limits[0],Math.min(10000-limits[2],dx))
 moving.y=Math.max(-limits[1],Math.min(10000-limits[3],dy))
 if(Math.hypot(e.clientX-start[0],e.clientY-start[1])>3)moving.dragged=true
 if(moving.dragged)path.setAttribute('transform','translate('+moving.x*slot.base.width/10000+' '+moving.y*slot.base.height/10000+')')
}
function resetEdit(){
 if(moving)moving.path.removeAttribute('transform')
 if(rub)for(const item of rub.items)if(item.changed)trace(item.path,item.m.points,rub.slot.base)
 rub=moving=null
}
scroller.addEventListener('pointerdown',e=>{
 if(commentMode||e.target.closest(".commentPin")||editor||typingMode||e.button!==0||!e.isPrimary||gesture||writing||marker||textTool)return
 const slot=e.target.closest('.sheet')
 if(!slot?.ready)return
 if(eraseMode)beginErase(slot,e)
 else{
 const m=inkAt(slot,e)[0]
 if(!m)return
 const x=m.points.filter((_,i)=>!(i%2)),y=m.points.filter((_,i)=>i%2)
 moving={m,slot,path:[...slot.strokes.children].find(n=>n.dataset.id===m.mark),pointer:e.pointerId,start:[e.clientX,e.clientY],bounds:slot.getBoundingClientRect(),limits:[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]}
 }
 e.preventDefault();getSelection().removeAllRanges();slot.setPointerCapture(e.pointerId)
})
scroller.addEventListener('pointermove',e=>{
 if(rub?.pointer===e.pointerId)eraseSample(e)
 if(moving?.pointer===e.pointerId)moveSample(e)
})
scroller.addEventListener('pointerup',async e=>{
 if(rub?.pointer===e.pointerId){
 eraseSample(e);const session=rub;rub=null;skipClick=true
 try{await saveRub(session)}finally{for(const item of session.items)if(item.changed)item.path.remove();if(current)overlay()}
 }else if(moving?.pointer===e.pointerId){
 moveSample(e)
 const {m,x,y,dragged,path}=moving;moving=null
 if(!dragged)return
 skipClick=true
 try{if(current?.marks.get(m.mark)===m)await save({...m,points:m.points.map((v,i)=>v+(i%2?y:x))})}
 finally{path.removeAttribute('transform')}
 }
})
scroller.addEventListener('lostpointercapture',e=>{
 if(rub?.pointer===e.pointerId||moving?.pointer===e.pointerId)resetEdit()
})


const androidInput=!!window.LumosAndroid||/Android/i.test(navigator.userAgent)
// One fullscreen menu reuses the regular pen and eraser settings.
const drawToggle=toolButton('quickDraw','Ink and eraser',toggleDrawingMenu)
drawToggle.append(icon('pen'),document.createTextNode('⌄'))
quickTools.append(drawToggle)
const drawPop=el('div','')
drawPop.id='drawPop';drawPop.hidden=true;desk.append(drawPop)
function showDrawingState(){
 if(!document.getElementById('quickDraw'))return
 drawToggle.setAttribute('aria-expanded',String(!drawPop.hidden))
 drawToggle.setAttribute('aria-pressed',String(writing||!!eraseMode))
 drawToggle.firstChild.replaceWith(icon(eraseMode?'eraser':'pen'))
 drawToggle.style.setProperty('--nib',writing?penColor:'transparent')
 $('#quickSelect').setAttribute('aria-pressed',String(!marker&&!writing&&!eraseMode&&!textTool))
}
function closeDrawingMenu(){
 if(drawPop.hidden)return
 drawPop.hidden=true;penPanel.hidden=eraseModes.hidden=true
 readerRoot.append(penPanel,eraseModes)
 showDrawingState()
}
function toggleDrawingMenu(){
 if(!drawPop.hidden){closeDrawingMenu();return}
 hideMenu();penPanel.hidden=true;eraseModes.hidden=true
 openEraser()
 const penChoice=button('Ink',()=>{setWriting(true);closeDrawingMenu()})
 penChoice.id='usePen';penChoice.prepend(icon('pen'))
 penChoice.classList.toggle('on',writing)
 drawPop.replaceChildren(penChoice,penPanel,el('b','Eraser'),eraseModes)
 penPanel.hidden=false;drawPop.hidden=false;showDrawingState()
}
drawPop.addEventListener('click',e=>{
 if(e.target.closest('#eraseModes')){closeDrawingMenu();return}
 if(e.target.closest('.penColors,.penSizes')){
 if(!writing)setWriting(true)
 penPanel.hidden=false;eraseModes.hidden=false;$('#usePen').classList.add('on')
 for(const b of eraseModes.children)b.setAttribute('aria-pressed','false')
 showDrawingState()
 }
})
document.addEventListener('pointerdown',e=>{
 if(!drawPop.contains(e.target)&&!drawToggle.contains(e.target)&&!colorDialog.contains(e.target))closeDrawingMenu()
},true)

// Text annotations are stored in document coordinates. Only Save PDF exports them.
const families=['Calibri','Arial','Cambria','Georgia','Times New Roman','Verdana','Segoe UI','Courier New','Nirmala UI','Noto Sans Bengali']
let typingMode='',editor=null
function family(m){return families.includes(m.font)?m.font:'Calibri'}
function safeSize(m){return Math.max(5,Math.min(144,Number(m.size)||10))}
function safeColor(m){return /^#[a-f0-9]{6}$/i.test(m.color)?m.color:'#ff0000'}
function textFormat(n,m,slot){
 const scale=slot.px/slot.base.width
 Object.assign(n.style,{left:100*m.x+'%',top:100*m.y+'%',fontFamily:'"'+family(m)+'", Arial, sans-serif',fontSize:safeSize(m)*scale+'px',color:safeColor(m),lineHeight:'1.22'})
}
// Keep text clickable while its library event is in flight.
const pendingText=new Map()
function drawTexts(slot){
 const nodes=new Map([...slot.querySelectorAll('.typedMark')].map(n=>[n.dataset.mark,n]))
 function render(m){
 if(m.id!==current.id||m.page!==slot.num||m.kind!=='textbox'||editor?.m.mark===m.mark)return
 const n=nodes.get(m.mark)||el('div','')
 nodes.delete(m.mark)
 n.className='typedMark';n.dataset.mark=m.mark;n.title='Click to edit text'
 n.textContent=m.text;textFormat(n,m,slot)
 if(!n.parentNode)slot.append(n)
 }
 for(const m of current.marks.values())if(!pendingText.has(m.mark))render(m)
 for(const m of pendingText.values())render(m)
 for(const n of nodes.values())n.remove()
}
function modeUI(mode){
 typingMode=mode
 for(const name of ['type','change']){
 commands.get(name).classList.toggle('on',name===mode)
 commands.get(name).setAttribute('aria-pressed',String(name===mode))
 }
 scroller.classList.toggle('typeHere',mode==='type')
 scroller.classList.toggle('changeHere',mode==='change')
 if(mode)commands.get('select').classList.remove('on')
}
function textMode(mode){
 if(dialog.open)close()
 const next=typingMode===mode?'':mode
 setMarker(false);getSelection().removeAllRanges();modeUI(next)
 if(next==='change')for(const slot of visibleSlots)prepareLines(slot)
}
function positionEditor(){
 if(!editor)return
 const {slot,m,input,bar}=editor
 if(!input.isConnected)return
 textFormat(input,m,slot)
 const available=Math.max(30,slot.px*(1-m.x))
 input.style.width=Math.min(available,Math.max(100,slot.px*.2))+'px'
 input.style.width=Math.min(available,Math.max(input.offsetWidth,input.scrollWidth+12))+'px'
 input.style.height='1px';input.style.height=(input.scrollHeight+4)+'px'
 const rect=input.getBoundingClientRect()
 bar.style.left=Math.min(innerWidth-bar.offsetWidth-6,Math.max(6,rect.left))+'px'
 bar.style.top=Math.max(5,Math.min(innerHeight-bar.offsetHeight-4,rect.top>bar.offsetHeight+12?rect.top-bar.offsetHeight-7:rect.bottom+6))+'px'
}
function beginTyping(slot,mark){
 clearTimeout(zoomTimer);if(editor)finishTyping()
 const m={...mark},native=m.kind==='nativeText'
 const input=el('textarea',''),bar=el('div','')
 input.value=m.text;input.className=native?'inlineText editSource':'inlineText';input.ariaLabel=native?'Edit PDF text':'Add text';input.wrap='off';input.maxLength=2000
 bar.id='typeBar';bar.setAttribute('role','toolbar')
 editor={slot,input,bar,m,book:current,lastText:m.text,before:pendingText.get(m.mark)||current.marks.get(m.mark)}
 if(!native){
 const face=el('select',''),size=el('input',''),tint=el('input','')
 face.ariaLabel='Font';size.ariaLabel='Font size in points';tint.ariaLabel='Text color'
 for(const f of families)face.add(new Option(f,f))
 face.value=family(m);size.type='number';size.min=5;size.max=144;size.value=safeSize(m)
 tint.type='color';tint.value=safeColor(m)
 face.onchange=()=>{m.font=face.value;positionEditor();input.focus()}
 size.oninput=()=>{if(size.value){m.size=safeSize({size:size.value});positionEditor()}}
 tint.oninput=()=>{m.color=tint.value;positionEditor()}
 const handle=button('✥',()=>{});handle.title=handle.ariaLabel='Drag to move text';handle.className='moveText'
 handle.onpointerdown=e=>{
 e.preventDefault();handle.setPointerCapture(e.pointerId)
 const r=slot.getBoundingClientRect(),x=m.x,y=m.y
 handle.onpointermove=f=>{
 m.x=Math.max(0,Math.min(.97,x+(f.clientX-e.clientX)/r.width))
 m.y=Math.max(0,Math.min(.98,y+(f.clientY-e.clientY)/r.height))
 positionEditor()}
 handle.onlostpointercapture=()=>handle.onpointermove=null
 }
 bar.append(handle,face,size,tint)
 }else bar.append(el('span','Edit line'))
 const done=button('✓',()=>finishTyping()),cancel=button('×',()=>finishTyping(true))
 done.ariaLabel=done.title='Apply text';cancel.ariaLabel=cancel.title='Cancel'
 done.id='applyText';bar.append(done)
 if(native)bar.append(cancel)
 else{
 const del=button('Delete',()=>finishTyping(false,true));del.id='deleteText';bar.append(del)
 }
 slot.append(input);readerRoot.append(bar);drawTexts(slot)
 input.oninput=()=>{if(input.value.trim())editor.lastText=input.value;input.setCustomValidity('');positionEditor()}
 input.onkeydown=e=>{
 if(e.isComposing)return
 if(e.key==='Escape'){e.stopPropagation();e.preventDefault();finishTyping(true)}
 else if(e.key==='Enter'&&(native||e.ctrlKey||e.metaKey)){e.preventDefault();finishTyping()}
 }
 positionEditor();input.focus({preventScroll:true});if(native)input.select();else input.setSelectionRange(input.value.length,input.value.length)
 requestAnimationFrame(()=>{if(editor?.input===input&&document.activeElement===document.body)input.focus({preventScroll:true})})
}
function finishTyping(cancel=false,remove=false){
 if(!editor)return true
 const {input,m,slot,bar,before,book,lastText}=editor
 m.text=input.value
 if(!cancel&&m.kind==='nativeText'&&m.engine!=='lines'&&!/^[ -~]*$/.test(m.text)){
 input.setCustomValidity('This PDF font supports basic English characters only.');input.reportValidity();return false
 }
 editor=null;input.remove();bar.remove()
 if(androidInput&&slot.oldScale!==scale){
  clearTimeout(zoomTimer);zoomTimer=setTimeout(()=>{if(current===book&&!editor&&!gesture&&!stroke&&!drag)refreshZoom()},180)
 }
 if(m.kind==='textbox'){
 if(!m.text.trim())m.text=before?.text||lastText
 const event=remove?(before&&removeEvent(before)):(m.text.trim()&&JSON.stringify(m)!==JSON.stringify(before)&&m)
 if(event){
 pendingText.set(m.mark,event)
 save(event).then(()=>{
 if(pendingText.get(m.mark)!==event)return
 pendingText.delete(m.mark)
 if(current===book&&slot.isConnected)drawTexts(slot)
 }).catch(err=>{
 if(pendingText.get(m.mark)===event){
 pendingText.delete(m.mark)
 if(!remove)book.marks.set(m.mark,m)
 if(current===book&&slot.isConnected)drawTexts(slot)
 }
 toast('Text change could not sync. '+err.message)
 })
 }
 if(current===book&&slot.isConnected)drawTexts(slot)
 }else if(!cancel){
 if(m.text===m.original){if(before)save(removeEvent(before))}
 else if(JSON.stringify(m)!==JSON.stringify(before))save(m).catch(err=>toast(err.message))
 }
 return true
}
document.addEventListener('pointerdown',e=>{
 if(!editor||editor.bar.contains(e.target)||editor.input.contains(e.target))return
 if(!finishTyping()){e.preventDefault();e.stopImmediatePropagation()}
},true)
scroller.addEventListener('scroll',()=>{if(editor)positionEditor()})
 window.visualViewport?.addEventListener('resize',()=>{
 if(!editor)return
 const r=editor.input.getBoundingClientRect(),height=window.visualViewport.height
 if(r.bottom>height-12)scroller.scrollBy(0,r.bottom-height+55)
 positionEditor()
 })
scroller.addEventListener('pointerdown',e=>{
 if(commentMode||e.target.closest('.inlineText,.commentPin')||e.button!==0||!e.isPrimary)return
 const slot=e.target.closest('.sheet')
 if(!slot?.ready||marker||writing||eraseMode||textTool)return
 const typed=e.target.closest('.typedMark')
 if(!typingMode&&!typed)return
 e.preventDefault();e.stopImmediatePropagation()
 focusSlot(slot)
 const r=slot.getBoundingClientRect()
 if(typed){
 const m=pendingText.get(typed.dataset.mark)||current.marks.get(typed.dataset.mark)
 if(m)beginTyping(slot,m)
 }else if(typingMode==='type'){
 modeUI('');commands.get('select').classList.add('on')
 if(androidInput&&scale<1.5){fitPage=false;zoomTo(1.5,anchorAt(e.clientX,e.clientY))}
 beginTyping(slot,{type:'note',kind:'textbox',id:current.id,mark:uuid(),page:slot.num,text:'',font:'Calibri',size:10,color:'#ff0000',x:Math.min(.97,clamp((e.clientX-r.left)/r.width)),y:Math.min(.98,clamp((e.clientY-r.top)/r.height))})
 }else if(typingMode==='change'){
 const span=e.target.closest('.lineTarget')
 if(!span?.lineInfo){toast('Choose an outlined line. Scanned images need OCR.');return}
 const b=span.getBoundingClientRect(),info=span.lineInfo
 beginTyping(slot,{...info,type:'note',kind:'nativeText',id:current.id,page:slot.num,mark:info.mark||uuid(),text:span.textContent,x:(b.left-r.left)/r.width,y:(b.top-r.top)/r.height,size:info.actualSize,font:info.face,color:info.color})
 }
},true)
async function printText(m,pdfOut,out,v,at,unit,rotate){
 const size=safeSize(m),lines=m.text.split('\n')
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const font=size+'px "'+family(m)+'", Arial, sans-serif'
 ctx.font=font
 const width=Math.min(v.width*(1-m.x),Math.max(1,...lines.map(line=>ctx.measureText(line).width))+3)
 const height=Math.min(v.height*(1-m.y),size*1.22*lines.length+2)
 if(!(width>0&&height>0))return
 const ratio=Math.min(4,4096/width,4096/height)
 canvas.width=Math.ceil(width*ratio);canvas.height=Math.ceil(height*ratio)
 ctx.scale(ratio,ratio);ctx.font=font;ctx.fillStyle=safeColor(m);ctx.textBaseline='middle'
 lines.forEach((line,i)=>ctx.fillText(line,0,(i+.5)*size*1.22))
 const image=await pdfOut.embedPng(canvas.toDataURL())
 out.drawImage(image,{...at(m.x*v.width,m.y*v.height+height),width:width*unit,height:height*unit,rotate})
}
// Identify supported standard-font text operators by page and byte offset.
// Rebuild from the original on each edit so undo never rewrites the source file.
function pageRuns(src,num){
 const {PDFName,PDFRawStream,PDFArray,decodePDFRawStream}=PDFLib
 const name=PDFName.of,p=src.getPage(num-1),contents=p.node.Contents()
 const fonts=p.node.Resources()?.lookup(name('Font'))
 const streams=contents instanceof PDFArray?contents.asArray().map(ref=>src.context.lookup(ref)):[contents]
 const found=[]
 streams.forEach((s,index)=>{
 if(!(s instanceof PDFRawStream))return
 const data=new TextDecoder('latin1').decode(decodePDFRawStream(s).decode())
 if(/[^\x09\x0a\x0d\x20-\x7e]|\bBI\b|%|\\/.test(data))return
 for(const hit of data.matchAll(/\(([^()]+)\)\s*Tj\b/g)){
 const original=hit[1],start=data.lastIndexOf('BT',hit.index)
 if(!original.trim()||start<0||data.lastIndexOf('ET',hit.index)>start)continue
 const font=[...data.slice(start,hit.index).matchAll(/\/([\w.-]+)\s+[\d.]+\s+Tf\b/g)].pop()
 const f=font&&fonts?.lookup(name(font[1]))
 const face=f&&String(f.get(name('BaseFont')))
 if(!f||!/^\/(Helvetica|Times-Roman|Courier)(-Bold|-Oblique|-BoldOblique)?$/.test(face)||f.has(name('ToUnicode'))||!['undefined','/WinAnsiEncoding','/StandardEncoding'].includes(String(f.get(name('Encoding')))))continue
 found.push({index,offset:hit.index+1,original,face:face.includes('Times')?'Times New Roman':face.includes('Courier')?'Courier New':'Arial',data})
 }
 })
 return found
}
function lineKey(m){return m.index+'-'+m.offset}
function patchOriginal(pdfDoc,list){
 const {PDFName,PDFArray}=PDFLib
 for(const number of new Set(list.map(m=>m.page))){
 const page=pdfDoc.getPage(number-1),contents=page.node.Contents()
 const changes=new Map(list.filter(m=>m.page===number).map(m=>[lineKey(m),m]))
 const groups=new Map(),runs=pageRuns(pdfDoc,number)
 for(const run of runs){
 const m=changes.get(lineKey(run))
 if(!m||m.original!==run.original||!/^[ -~]*$/.test(m.text))continue
 const data=groups.get(run.index)??run.data
 groups.set(run.index,data)
 }
 for(const [i,original] of groups){
 let text=original
 for(const run of [...runs].reverse()){
 if(run.index!==i)continue
 const m=changes.get(lineKey(run))
 if(!m||m.original!==run.original||!/^[ -~]*$/.test(m.text))continue
 text=text.slice(0,run.offset)+m.text.replace(/[()\\]/g,'\\$&')+text.slice(run.offset+run.original.length)
 }
 const ref=pdfDoc.context.register(pdfDoc.context.flateStream(text))
 const now=page.node.Contents()
 if(now instanceof PDFArray){
 const copy=now.clone();copy.set(i,ref);page.node.set(PDFName.of('Contents'),copy)
 }else page.node.set(PDFName.of('Contents'),ref)
 }
 }
}
async function applyNative(t,rerender=true){
 if(!t)return
 const edits=[...t.book.marks.values()].filter(m=>m.kind==='nativeText')
 const stamp=JSON.stringify(edits)
 if(stamp===t.stamp)return
 if(t.building===stamp)return t.work
 t.building=stamp
 t.work=(async()=>{
 let source=t.original,job=null
 if(edits.length){
 const legacy=edits.filter(m=>m.engine!=='lines'),modern=edits.filter(m=>m.engine==='lines')
 let bytes=await t.original.getData()
 if(legacy.length){
 const src=await PDFLib.PDFDocument.load(bytes)
 patchOriginal(src,legacy);bytes=await src.save()
 }
 const legacyStamp=JSON.stringify(legacy)
 if(t.legacyStamp!==legacyStamp&&legacy.length){
 t.muDoc?.destroy();t.muDoc=null;t.lineCache?.clear();t.legacyJob?.destroy()
 t.legacyJob=pdf.getDocument(options(bytes.slice()));t.legacySource=await t.legacyJob.promise;t.legacyStamp=legacyStamp
 }
 if(modern.length)bytes=await rewriteLines(bytes,modern,t.original)
 job=pdf.getDocument(options(bytes));source=await job.promise
 }
 if(t.building!==stamp||!opened.has(t.book.id)){job?.destroy();return}
 const old=t.preview
 t.preview=job;t.doc=source;t.stamp=stamp
 if(rerender&&current===t.book){
 const anchor=displayAnchor()
 doc=source
 if(activeFind()?.open)closeFind()
 await render(anchor)
 }
 old?.destroy()
 })()
 try{await t.work}finally{if(t.building===stamp)t.building=null}
}

const markupPanel=el('div','')
markupPanel.id='markupPanel';markupPanel.hidden=true
readerRoot.append(markupPanel)
let arrowOpen=null
function closeMarkup(){
 markupPanel.hidden=true;arrowOpen?.setAttribute('aria-expanded','false');arrowOpen=null
}
function annotationOptions(id,kind,arrow=commands.get(id+'Options')){
 const same=arrowOpen===arrow
 closeMarkup()
 if(same)return
 arrowOpen=arrow;arrow.setAttribute('aria-expanded','true')
 markupPanel.replaceChildren()
 if(kind==='Highlight'){
 for(const [mode,label] of [['text','Highlight text'],['area','Highlight area']]){
 const b=button(label,()=>{
 highlightMode=localStorage.highlightMode=mode;closeMarkup()
 setMarker(false);getSelection().removeAllRanges();markWith('Highlight')
 })
 b.setAttribute('aria-pressed',String(mode===highlightMode));b.className='highlightChoice'
 if(androidUI)b.prepend(icon(mode==='text'?'marker':'region'))
 markupPanel.append(b)
 }
 }
 markupPanel.append(colors(markColor(kind),c=>{rememberColor(kind,c);updateTools();closeMarkup()}))
 markupPanel.hidden=false
 const r=arrow.getBoundingClientRect()
 markupPanel.style.left=Math.max(5,Math.min(innerWidth-markupPanel.offsetWidth-5,r.right-markupPanel.offsetWidth))+'px'
 markupPanel.style.top=r.bottom+5+'px'
}
document.addEventListener('pointerdown',e=>{
 if(!markupPanel.contains(e.target)&&!colorDialog.contains(e.target)&&!arrowOpen?.contains(e.target))closeMarkup()
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMarkup()})
tools.addEventListener('scroll',closeMarkup)

let commentMode=false,commentEditor=null
$('#comment').onclick=()=>{
 const enabled=!commentMode
 setMarker(false);getSelection().removeAllRanges()
 commentMode=enabled
 $('#comment').classList.toggle('on',enabled)
 scroller.classList.toggle('commentMode',enabled)
 if(enabled){commands.get('select').classList.remove('on');toast('Click the page to place a comment.')}
}
function finishComment(action='save'){
 if(!commentEditor)return
 const {panel,field,mark,existing}=commentEditor
 commentEditor=null;panel.remove()
 if(action==='cancel'||mark.embedded)return
 if(action==='delete'){if(existing)save(removeEvent(mark));return}
 if(field.value.trim()&&(field.value!==mark.text||panel.dataset.moved))save({...mark,text:field.value})
}
async function readEmbeddedComments(slot,p,stale,embedded){
 const items=embedded?.items||await p.getAnnotations({intent:'display'})
 if(stale())return
 const v=p.getViewport({scale:1})
 addPageLinks(slot,items,v)
 slot.embeddedComments=[]
 for(const a of items){
 if(embedded?.refs.has(a.id)||a.subtype!=='Text'||!a.rect||!a.contentsObj?.str)continue
 const [x,y]=v.convertToViewportPoint((a.rect[0]+a.rect[2])/2,(a.rect[1]+a.rect[3])/2)
 slot.embeddedComments.push({kind:'comment',page:slot.num,embedded:true,mark:'embedded-'+a.id,text:a.contentsObj.str,color:'#ffcc4d',x:clamp(x/v.width),y:clamp(y/v.height)})
 }
 if(slot.embeddedComments.length)drawComments(slot)
}
function drawComments(slot){
 slot.querySelectorAll('.commentPin').forEach(n=>n.remove())
 for(const mark of [...(slot.embeddedComments||[]),...current.marks.values()]){
 if(mark.page!==slot.num||mark.kind!=='comment')continue
 const pin=button('',()=>{if(pin.dragged){pin.dragged=false;return}openComment(slot,mark,true)})
 pin.className='commentPin';pin.dataset.mark=mark.mark
 pin.title=pin.ariaLabel='Open comment';pin.append(icon('comment'))
 pin.style.left='clamp(11px,'+mark.x*100+'%,100% - 11px)';pin.style.top='clamp(11px,'+mark.y*100+'%,100% - 11px)'
 pin.style.background=safeColor(mark)
 if(!mark.embedded)commentDrag(pin,(dx,dy,done)=>{
 const r=slot.getBoundingClientRect(),x=clamp(mark.x+dx/r.width),y=clamp(mark.y+dy/r.height)
 pin.style.left=x*100+'%';pin.style.top=y*100+'%'
 if(done){pin.dragged=true;save({...mark,x,y})}
 })
 pin.onpointerdown=e=>e.stopPropagation()
 pin.addEventListener('click',e=>e.stopPropagation())
 slot.append(pin)
 }
}
function positionComment(){
 if(!commentEditor)return
 const {panel,mark,slot}=commentEditor
 const r=slot.getBoundingClientRect(),x=r.left+r.width*mark.x,y=r.top+r.height*mark.y
 const view=window.visualViewport
 const bottom=(view?.height||innerHeight)+(view?.offsetTop||0)
 panel.style.left=Math.max(5,Math.min(innerWidth-panel.offsetWidth-5,Number.isFinite(mark.boxX)?r.left+r.width*mark.boxX:x-14))+'px'
 panel.style.top=Math.max(5,Math.min(bottom-panel.offsetHeight-5,Number.isFinite(mark.boxY)?r.top+r.height*mark.boxY:y+panel.offsetHeight+20>bottom?y-panel.offsetHeight-14:y+14))+'px'
}
function openComment(slot,mark,existing){
 finishComment()
 mark={...mark}
 const panel=el('div',''),field=el('textarea',''),controls=el('div','')
 panel.id='commentBox';field.placeholder='Write a comment…';field.ariaLabel='Comment'
 field.value=mark.text;field.maxLength=2000
 commentEditor={panel,field,mark,existing,slot}
 if(mark.embedded){field.readOnly=true;field.ariaLabel='Embedded PDF comment'}
 else if(existing)controls.append(button('Delete',()=>finishComment('delete')))
 if(!mark.embedded)controls.append(button('Cancel',()=>finishComment('cancel')))
 controls.append(button(mark.embedded?'Close':'Done',()=>finishComment()))
 const grip=el('header','⠿  Comment');grip.title='Drag to reposition'
 commentDrag(grip,(dx,dy,done,start)=>{
  const r=slot.getBoundingClientRect()
  mark.boxX=(start.left+dx-r.left)/r.width;mark.boxY=(start.top+dy-r.top)/r.height
  panel.dataset.moved='1';positionComment()
 },panel)
 panel.append(grip,field,controls);readerRoot.append(panel)
 field.onkeydown=e=>{
 if(e.isComposing)return
 if(e.key==='Escape'||(e.key==='Enter'&&(e.ctrlKey||e.metaKey))){
 e.preventDefault();e.stopPropagation();finishComment()
 }
 }
 positionComment();field.focus({preventScroll:true})
}
document.addEventListener('pointerdown',e=>{
 if(commentEditor&&!commentEditor.panel.contains(e.target))finishComment()
},true)
scroller.addEventListener('click',e=>{
 if(!commentMode&&!e.target.closest('.commentPin'))return
 const slot=e.target.closest('.sheet')
 if(!slot?.ready)return
 if(e.target.closest('.commentPin'))return
 if(e.button!==0)return
 e.stopPropagation();e.preventDefault()
 const r=slot.getBoundingClientRect()
 setMarker(false)
 openComment(slot,{id:current.id,page:slot.num,mark:uuid(),type:'note',kind:'comment',color:'#ffcc4d',text:'',x:clamp((e.clientX-r.left)/r.width),y:clamp((e.clientY-r.top)/r.height)},false)
},true)
scroller.addEventListener('scroll',()=>finishComment())
window.visualViewport?.addEventListener('resize',positionComment)
window.addEventListener('resize',positionComment)

function commentDrag(node,move,target=node){
 node.style.touchAction='none'
 node.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary)return
 const rect=target.getBoundingClientRect()
 node.setPointerCapture(e.pointerId)
 let moved=false
 function drag(t){
  if(t.pointerId!==e.pointerId)return
  const dx=t.clientX-e.clientX,dy=t.clientY-e.clientY
  if(!moved&&Math.hypot(dx,dy)<4)return
  moved=true;move(dx,dy,t.type==='pointerup',rect)
 }
 function stop(t){
  if(t.pointerId!==e.pointerId)return
  drag(t)
  node.removeEventListener('pointermove',drag);node.removeEventListener('pointerup',stop);node.removeEventListener('pointercancel',stop)
 }
 node.addEventListener('pointermove',drag);node.addEventListener('pointerup',stop);node.addEventListener('pointercancel',stop)
 })
}

// The Android reader shares document commands and annotation state with desktop.
async function phoneText(content,viewport,words){
 const inner=el('div','');inner.className='pdfText'
 words.replaceChildren(inner)
 const layer=new pdf.TextLayer({textContentSource:content,container:inner,viewport})
 inner.style.setProperty('--total-scale-factor',viewport.scale*(viewport.userUnit||1))
 await layer.render()
 const sideways=viewport.rotation%180!==0
 inner.style.width=(sideways?viewport.height:viewport.width)+'px'
 inner.style.height=(sideways?viewport.width:viewport.height)+'px'
 inner.style.setProperty('--total-scale-factor',viewport.scale*(viewport.userUnit||1))
 let run=0
 for(const span of inner.querySelectorAll('span:not(.markedContent)')){
 if(span.textContent)span.dataset.run=run++
 }
}
function phoneAction(label,key,fn){
 const b=button(label,fn);b.className='phoneAction';b.prepend(icon(key))
 return b
}
function phoneSheet(label){
 const box=modal(label)
 const sheet=el('section','');sheet.className='phoneSheet'
 box.append(sheet);return sheet
}
function phoneView(){
 const sheet=phoneSheet('View')
 const modes=el('div','');modes.className='pageModes'
 for(const [title,key] of [['Day','sun'],['Paper','paper'],['Night','moon']]){
 const mode=title.toLowerCase()
 const b=phoneAction(title,key,()=>{localStorage.theme=mode;readerRoot.className=mode;close()})
 b.dataset.mode=mode;b.setAttribute('aria-pressed',String((localStorage.theme||'day')===mode));modes.append(b)
 }
 sheet.append(modes,phoneAction('Bookmarks','bookmarks',()=>{close();$('#bookmarks').click()}),
 phoneAction('Thumbnails','browse',()=>{close();$('#browse').click()}),
 phoneAction(continuous?'Single page':'Continuous scroll','pages',()=>{close();switchMode()}),
 ...(androidInput?[phoneAction('Reading mode','paper',()=>reflowPage(page))]:[]),
 phoneAction(annotationsOff?'Show annotations':'Hide annotations','marks',toggleAnnotations))
}
function phoneFiles(){
 const sheet=phoneSheet('Open PDFs')
 for(const t of opened.values()){
 const row=el('div','');row.className='phoneDocument'
 const choose=phoneAction(t.book.title,'paper',()=>{close();openBook(t.book)})
 choose.setAttribute('aria-pressed',String(t.book===current))
 const remove=button('×',async()=>{close();await closeBook(t)})
 remove.ariaLabel='Close '+t.book.title
 row.append(choose,remove);sheet.append(row)
 }
 sheet.append(phoneAction('Collections','folder',()=>{close();collectionToggle.click();collectionMenu.style.top=topBar.getBoundingClientRect().bottom+4+'px'}))
 sheet.append(phoneAction('Open another PDF','plusDoc',()=>{close();library()}))
}
function phoneMore(){
 const sheet=phoneSheet('Tools')
 const grid=el('div','');grid.className='phoneGrid';sheet.append(grid)
 grid.append(phoneAction('Insert image','picture',insertPicture),phoneAction('PDF details','info',()=>bookPanel(current)),
  phoneAction('Print preview','print',printPdf),phoneAction('Compress PDF','compress',compressionPanel))
 for(const [label,key,id] of [['Comment','comment','comment'],['Edit text','edit','change'],['Annotations','marks','marks'],['Organize pages','pages','arrange']]){
  grid.append(phoneAction(label,key,()=>{close();commands.get(id).click()}))
 }
}
function phoneMarkup(){
 const anchor=commands.get('marker')
 if(arrowOpen===anchor){closeMarkup();return}
 const data=readSelection()
 closeMarkup();arrowOpen=anchor;anchor.setAttribute('aria-expanded','true')
 const row=el('div','');row.className='phoneMarkKinds'
 markupPanel.replaceChildren(row)
 const options=el('div','');options.hidden=true;options.className='markOptions'
 markupPanel.append(options)
 for(const [key,label] of [['marker','Highlight'],['underline','Underline'],['strike','Strike']]){
  const kind=kinds[key],group=el('div','')
  function activate(){
   closeMarkup();setMarker(false)
   markWith(kind,data)
  }
  const main=phoneAction(label,key,activate)
  main.style.setProperty('--ink',markColor(kind))
  const arrow=button('⌄',()=>{
   const show=arrow.ariaExpanded!=='true'
   for(const n of row.querySelectorAll('.markArrow'))n.ariaExpanded='false'
   if(!markupPanel.querySelector('#shapeOptions').hidden)markupPanel.querySelector('#shapeToggle').click()
   options.hidden=!show;arrow.ariaExpanded=String(show)
   if(!show)return
   options.replaceChildren()
   if(key==='marker'){
    for(const [mode,title] of [['text','Highlight text'],['area','Highlight area']]){
     const b=phoneAction(title,mode==='text'?'marker':'region',()=>{
      highlightMode=localStorage.highlightMode=mode;activate()
     })
     b.classList.add('highlightChoice');options.append(b)
    }
   }
   options.append(colors(markColor(kind),c=>{rememberColor(kind,c);activate()}))
  })
  arrow.className='markArrow';arrow.ariaLabel=arrow.title=label+' options';arrow.ariaExpanded='false'
  group.append(main,arrow);row.append(group)
 }
 shapeDropdown()
 if(androidInput)row.append(phoneAction('Add text','type',()=>{closeMarkup();commands.get('type').click()}))
 markupPanel.hidden=false
 const rect=anchor.getBoundingClientRect()
 markupPanel.style.top=rect.bottom+5+'px'
 markupPanel.style.left=Math.max(6,Math.min(rect.left-30,innerWidth-markupPanel.offsetWidth-6))+'px'
}
let tapZoom=0
function phoneZoom(){
 let last=null,down=null
 const allowed=e=>!placement&&current&&activeSlot&&!gesture&&!writing&&!eraseMode&&!marker&&!textTool&&!editor&&!typingMode&&!commentMode&&!commentEditor&&!dialog.open&&
 !e.target.closest('button,input,textarea,.typedMark,.lineTarget,.strokes path')&&e.target.closest('.sheet')?.ready
 function toggle(x,y){
 if(zoomTimer)clearTimeout(zoomTimer)
 clearPreview();stopZoomTween()
 const anchor=anchorAt(x,y)
 const reset=!fitPage&&scale>1.1
 fitPage=false
 getSelection().removeAllRanges();hideMenu()
 const samples=[...activeSlot.words.querySelectorAll('span[data-run]')].filter(n=>n.textContent.trim().length>1).slice(0,80)
 const heights=samples.map(n=>n.getBoundingClientRect().height/scale).filter(h=>h>1).sort((a,b)=>a-b)
 const typical=heights[Math.floor(heights.length/2)]||10
 const target=reset?1:Math.min(3,Math.max(2,16/typical)),from=scale,start=performance.now(),source=doc
 cancelAnimationFrame(tapZoom);startPreview(anchor)
 function step(now){
  if(source!==doc||gesture||!current)return
  const t=clamp((now-start)/265)
  if(t===1){commitPreview(target,anchor);tapZoom=0;return}
  const ease=t*t*(3-2*t)
  previewZoom(from*Math.pow(target/from,ease),anchor)
  tapZoom=requestAnimationFrame(step)
 }
 tapZoom=requestAnimationFrame(step)
 }
 scroller.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.pointerType!=='touch'||!allowed(e)||!getSelection().isCollapsed){last=down=null;return}
 down={x:e.clientX,y:e.clientY,time:performance.now(),slot:e.target.closest('.sheet')}
 },true)
 scroller.addEventListener('pointercancel',()=>{down=last=null})
 scroller.addEventListener('pointerup',e=>{
 if(!down||!allowed(e)||e.pointerType!=='touch')return
 const now=performance.now(),tap=down;down=null
 if(now-tap.time>240||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10||marksAt(tap.slot,e).length){last=null;return}
 if(last&&last.slot===tap.slot&&now-last.time<340&&Math.hypot(tap.x-last.x,tap.y-last.y)<27){
 last=null;e.preventDefault();toggle(tap.x,tap.y)
 }else last={...tap,time:now}
 },true)

}
function setupPhone(){
 Object.assign(paths,{
 back:'M20 12H4m7-7-7 7 7 7',more:'M4 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
 save:'M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8',
 paper:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h7',
 width:'M3 4v16M21 4v16M6 12h12M9 9l-3 3 3 3m6-6 3 3-3 3',
 folder:'M3 5h7l2 3h9v12H3z',plusDoc:'M5 3h14v18H5zM8 12h8m-4-4v8',
 region:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5M8 8h8v8H8z',
 strokeErase:'M3 15 14 4l7 7-10 10H9zM7 11l7 7M15 21h6',down:'M6 9l6 6 6-6'
 })
 $('#zoom').replaceChildren(icon('width'))
 const back=$('#back'),title=toolButton('phoneTitle','Open PDFs',phoneFiles)
 back.replaceChildren(icon('back'));back.ariaLabel='Library'
 title.append($('#name'),icon('down'))
 const more=toolButton('phoneMore','More tools',phoneMore);paths.roundMore='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12h.2m4.2 0h.2m4.2 0h.2'
 more.append(icon('roundMore'),document.createTextNode('More'))
 const saveButton=commands.get('savePdf'),search=commands.get('find')
 for(const [b,label,key] of [[saveButton,'Save PDF','save'],[search,'Find','find']]){
 b.hidden=false;b.ariaLabel=b.title=label;b.replaceChildren(icon(key))
 }
 const saveAs=commands.get('saveAs')
 paths.saveAs='M4 20V3h13l4 4v4M8 3v6h8V3M8 20v-7h5M14 18l5-5 2 2-5 5-3 1z'
 saveAs.hidden=false;saveAs.title='Save As (Ctrl+Shift+S)';saveAs.ariaLabel='Save As';saveAs.replaceChildren(icon('saveAs'))
 topBar.append(back,title,search,saveButton,saveAs,fold)
 const dock={select:'Select',marker:'Markup',pen:'Ink',eraser:'Eraser',undo:'Undo',view:'View'}
 for(const [id,b] of commands)if(b.parentNode===tools)b.hidden=!dock[id]
 tools.querySelectorAll('hr').forEach(n=>n.remove())
 for(const [id,label] of Object.entries(dock)){
 const b=commands.get(id);b.ariaLabel=label;b.title=label
 b.lastChild.textContent=label;tools.append(b)
 }
 tools.append(more)
 // Android may suppress the click immediately after a drawing gesture.
 commands.get('select').addEventListener('pointerup',e=>{
  if(e.pointerType==='touch'&&e.isPrimary&&placement?.shape)setMarker(false)
 })
 commands.get('marker').onclick=phoneMarkup
 commands.get('pen').onclick=()=>androidInput&&!writing?setWriting(true):penOptions(commands.get('pen'))
 new MutationObserver(()=>{
 const id=textTool==='Underline'?'underline':textTool==='Strike'?'strike':'marker'
 const b=commands.get('marker')
 const shape=placement?.shape,active=!!(textTool||marker||shape)
 b.classList.toggle('phoneActive',active)
 b.setAttribute('aria-pressed',String(active))
 b.firstChild.replaceWith(icon(shape||id))
 b.lastChild.textContent=shape==='Rectangle'&&innerWidth<380?'Rect.':shape||'Markup'
 if(shape)commands.get('select').classList.remove('on')
 b.style.setProperty('--ink',shape?placement.color:markColor(kinds[id]))
 }).observe(scroller,{attributes:true,attributeFilter:['class']})
 phoneZoom()
}
if(androidUI)setupPhone()

// Keep touch endpoints in the PDF text runs. Native WebView selection can
// jump between absolutely positioned spans when the page is panned.
let fingerSelection=null
function clearFingerSelection(){
 if(!fingerSelection)return
 fingerSelection.layer.remove()
 fingerSelection=null
}
// The installed web app shares its layout with iPad, even on Windows.
const windowsMouse=desktopUI||(ipadUI&&/^Win/i.test(navigator.userAgentData?.platform||navigator.platform))
if(androidUI)installFingerText()
function installFingerText(){
 const mouseLayout=desktopUI||ipadUI
 let press,timer,frame,dragging,geometry
 const segment=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null
 const words=segment&&new Intl.Segmenter(undefined,{granularity:'word'})
 function hit(slot,x,y,initial){
  // Cache geometry per gesture in page-local pixels so scrolling only
  // needs one fresh layout measurement per animation frame.
  const pageBox=slot.getBoundingClientRect()
  x-=pageBox.left;y-=pageBox.top
  if(!geometry||geometry.width!==pageBox.width||geometry.words!==slot.words){
   const runs=[]
   for(const span of slot.words.querySelectorAll('[data-run]')){
    if(!span.textContent.trim())continue
    const b=span.getBoundingClientRect()
    if(!b.width||!b.height)continue
    runs.push({span,left:b.left-pageBox.left,right:b.right-pageBox.left,top:b.top-pageBox.top,bottom:b.bottom-pageBox.top})
   }
   geometry={width:pageBox.width,words:slot.words,runs}
   if(mouseLayout)geometry.lines=visualLines(runs,pageBox.width)
  }
  let best=Infinity,run
  const column=dragging?.fixed.run.column
  for(const b of geometry.runs){
   if(column&&column!==b.column)continue
   const dx=Math.max(0,b.left-x,x-b.right),dy=Math.max(0,b.top-y,y-b.bottom)
   if(initial&&(dx>10||dy>6))continue
   // At a ragged line ending prefer the nearest baseline, even in empty space.
   const lateral=column?Math.min(dx*.35,(b.bottom-b.top)*.25)+dx*.0001:Math.min(dx,32)*.35+dx*.01
   const score=Math.abs(y-(b.top+b.bottom)/2)+dy*5+lateral
   // A small dead band keeps the cursor on its line near the gap.
   const adjusted=mouseLayout&&b.line===dragging?.line?score-Math.min(5,(b.bottom-b.top)*.22):score
   if(adjusted<best){best=adjusted;run=b}
  }
  if(!run)return
  const node=run.span.firstChild,text=node.data
  if(!run.glyphs){
   const r=document.createRange()
   let offset=0
   run.glyphs=[]
   for(const part of segment?segment.segment(text):text){
    const end=offset+(segment?part.segment:part).length
    r.setStart(node,offset);r.setEnd(node,end)
    const b=r.getBoundingClientRect()
    run.glyphs.push({start:offset,end,left:b.left-pageBox.left,right:b.right-pageBox.left,x:(b.left+b.right)/2-pageBox.left,y:(b.top+b.bottom)/2-pageBox.top})
    offset=end
   }
  }
  let point
  best=Infinity
  for(const g of run.glyphs){
   const dx=mouseLayout?Math.max(g.left-x,x-g.right,0):x-g.x
   const d=dx**2+(y-g.y)**2
   if(d<best){best=d;point={node,start:g.start,end:g.end,index:+run.span.dataset.run,run}}
  }
  if(initial&&point&&!mouseLayout){
   const word=words?.segment(text).containing(point.start)
   if(word?.isWordLike){point.start=word.index;point.end=word.index+word.segment.length}
   else if(!words){
    while(point.start&&!/\s/.test(text[point.start-1]))point.start--
    while(point.end<text.length&&!/\s/.test(text[point.end]))point.end++
   }
  }
  if(mouseLayout&&dragging)dragging.line=run.line
  return point
 }
 function paint(fixed,point){
  const sel=fingerSelection
  if(!point||!sel)return
  const order=p=>sel.mouse?p.run.order:p.index
  const reverse=order(point)<order(fixed)||order(point)===order(fixed)&&point.start<fixed.start
  const a=reverse?point:fixed,b=reverse?fixed:point
  if(sel.a?.node===a.node&&sel.a.start===a.start&&sel.b.node===b.node&&sel.b.end===b.end)return
  const r=document.createRange()
  r.setStart(a.node,a.start);r.setEnd(b.node,b.end)
  const data=sel.mouse?visualSelection(sel.slot,a,b,geometry.lines):selectionData(sel.slot.words,r)
  if(!data?.text)return
  Object.assign(sel,{a,b,data})
  const frag=document.createDocumentFragment()
  for(const [x,y,w,h] of data.parts){
   const box=document.createElement('i')
   Object.assign(box.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'})
   frag.append(box)
  }
  for(const old of sel.layer.querySelectorAll('i'))old.remove()
  sel.layer.prepend(frag)
  if(sel.mouse)return
  for(const side of ['start','end']){
   const first=side==='start',handle=sel.layer.querySelector('[data-endpoint='+side+']')||document.createElement('b')
   const caret=r.cloneRange();caret.collapse(first)
   const rect=caret.getBoundingClientRect(),base=sel.slot.getBoundingClientRect()
   handle.dataset.endpoint=side
   handle.style.left=(rect.left-base.left)+'px'
   handle.style.top=((first?rect.top:rect.bottom)-base.top)+'px'
   if(!handle.isConnected)sel.layer.append(handle)
  }

 }
 function update(){
  frame=0
  if(!dragging||!fingerSelection)return
  const {x,y,fixed}=dragging,b=scroller.getBoundingClientRect()
  const speed=(v,lo,hi)=>Math.max(-12,Math.min(12,Math.min(0,v-lo-22)+Math.max(0,v-hi+22)))*.65
  const oldX=scroller.scrollLeft,oldY=scroller.scrollTop
  scroller.scrollBy(speed(x,b.left,b.right),speed(y,b.top,b.bottom))
  paint(fixed,hit(fingerSelection.slot,x,y,false))
  if(scroller.scrollLeft!==oldX||scroller.scrollTop!==oldY)frame=requestAnimationFrame(update)
 }
 function cancel(){
  clearTimeout(timer);cancelAnimationFrame(frame);frame=0;press=dragging=geometry=null
 }
 if(mouseLayout){installMouseText();return}
 document.addEventListener('pointerdown',e=>{
  if(menu.contains(e.target)||colorDialog.contains(e.target)||e.target.closest('.touchRange'))return
  cancel();clearFingerSelection()
  scroller.classList.toggle('fingerText',e.pointerType==='touch')
 },true)
 scroller.addEventListener('contextmenu',e=>{
  if(press||fingerSelection){e.preventDefault();e.stopImmediatePropagation()}
 },true)
 scroller.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){cancel();clearFingerSelection();return}
  const t=e.touches[0],x=t.clientX,y=t.clientY,side=e.target.dataset.endpoint
  if(side&&fingerSelection){
   e.preventDefault()
   const b=e.target.getBoundingClientRect()
   const fixed={...(side==='start'?fingerSelection.b:fingerSelection.a)}
   const offset=side==='start'?fixed.end-1:fixed.start
   const glyph=segment?.segment(fixed.node.data).containing(offset)
   fixed.start=glyph?.index??offset
   fixed.end=fixed.start+(glyph?.segment.length??1)
   dragging={fixed,dx:b.left+b.width/2-x,dy:b.top+b.height/2-y+(side==='start'?12:-12)}
   return
  }
  const slot=e.target.closest('.sheet')
  if(placement||e.target.closest('.pictureFrame,img.placedObject')||!slot?.ready||gesture||writing||marker||eraseMode||typingMode||commentMode||editor||picking||e.target.closest('button,textarea,.typedMark,.commentPin,.strokes path'))return
  press={x,y}
  timer=setTimeout(()=>{
   if(!press||!slot.isConnected||gesture||!slot.ready)return
   const fixed=hit(slot,x,y,true)
   if(!fixed)return
   clearTimeout(touchApply);getSelection().removeAllRanges();hideMenu()
   const layer=document.createElement('div');layer.className='touchRange';slot.append(layer)
   fingerSelection={slot,layer}
   paint(fixed,fixed)
   if(!fingerSelection.data){clearFingerSelection();return}
   dragging={fixed,dx:0,dy:0}
   skipClick=true
  },380)
 },{passive:false})
 scroller.addEventListener('touchmove',e=>{
  if(e.touches.length!==1)return
  const t=e.touches[0]
  if(!dragging){
   if(press&&Math.hypot(t.clientX-press.x,t.clientY-press.y)>8)cancel()
   return
  }
  e.preventDefault()
  dragging.x=t.clientX+dragging.dx;dragging.y=t.clientY+dragging.dy
  if(!frame)frame=requestAnimationFrame(update)
 },{passive:false})
 scroller.addEventListener('touchend',e=>{
  if(!dragging||!fingerSelection){cancel();return}
  e.preventDefault()
  if(frame){cancelAnimationFrame(frame);update()}
  const data=fingerSelection.data,moved=dragging.x!=null
  cancel()
  if(textTool&&moved)markWith(textTool,data)
  else showMenu(data,data.bounds.left,data.bounds.bottom+40)
 },{passive:false})
 scroller.addEventListener('touchcancel',()=>{cancel();clearFingerSelection()})

 function installMouseText(){
  document.addEventListener('pointerdown',e=>{
   if(e.button!==0||menu.contains(e.target)||colorDialog.contains(e.target))return
   if(e.target.closest('#marker,#underline,#strike,#quickHighlight'))return
   cancel();clearFingerSelection()
  },true)
  scroller.addEventListener('pointerdown',e=>{
   const slot=e.target.closest('.sheet')
   if(e.pointerType!=='mouse'||e.button!==0||!slot?.ready||e.defaultPrevented||e.shiftKey||
    writing||marker||eraseMode||typingMode||commentMode||editor||picking||moving||
    e.target.closest('.commentPin,.typedMark,.strokes path,button,textarea'))return
   const fixed=hit(slot,e.clientX,e.clientY,true)
   if(!fixed){geometry=null;return}
   press={fixed,slot,x:e.clientX,y:e.clientY,id:e.pointerId}
  })
  scroller.addEventListener('mousedown',e=>{
   if(!press||e.button!==0)return
   if(e.detail>1){cancel();return}
   e.preventDefault();getSelection().removeAllRanges()
   press.slot.setPointerCapture(press.id)
  })
  document.addEventListener('pointermove',e=>{
   if(!press||press.id!==e.pointerId||!(e.buttons&1))return
   if(!dragging){
    if(Math.hypot(e.clientX-press.x,e.clientY-press.y)<3)return
    const layer=document.createElement('div');layer.className='touchRange'
    press.slot.append(layer)
    fingerSelection={slot:press.slot,layer,mouse:true}
    dragging={fixed:press.fixed,line:press.fixed.run.line}
    skipClick=true
   }
   dragging.x=e.clientX;dragging.y=e.clientY
   if(!frame)frame=requestAnimationFrame(update)
  })
  document.addEventListener('pointerup',e=>{
   if(!press||press.id!==e.pointerId)return
   if(dragging&&fingerSelection){
    cancelAnimationFrame(frame)
    paint(dragging.fixed,hit(press.slot,e.clientX,e.clientY,false))
   }
   cancel()
  },true)
  window.addEventListener('blur',cancel)
  document.addEventListener('copy',e=>{
   if(!fingerSelection?.data||dialog.open||e.target.matches('input,textarea,[contenteditable=true]'))return
   e.preventDefault();e.clipboardData.setData('text/plain',fingerSelection.data.text)
  })
  scroller.addEventListener('pointercancel',cancel)
  document.addEventListener('keydown',e=>{
   if(!fingerSelection?.data||dialog.open||colorDialog.open||e.target.matches('input,textarea,[contenteditable=true]'))return
   if(e.key==='Escape'){cancel();clearFingerSelection()}
   if(e.ctrlKey&&e.key.toLowerCase()==='c'){
    e.preventDefault()
    navigator.clipboard.writeText(fingerSelection.data.text).catch(()=>toast('Unable to copy selection.'))
   }
  })
 }
}

// A column gutter can be narrower than the usual gap between separate lines.
// Find repeated right-column starts, then check for text down both sides.
function detectColumns(rows,width){
 if(rows.length<2)return
 const h=rows.map(r=>r.height).sort((a,b)=>a-b)[Math.floor(rows.length/2)]
 const candidates=new Map()
 for(const row of rows){
  let end=-Infinity
  for(const b of row.items){
   if(b.left>width*.3&&b.left<width*.74&&b.left-end>=h*.55){
    const key=Math.round(b.left/(h*.45))
    const c=candidates.get(key)||{x:b.left,count:0}
    c.x=Math.min(c.x,b.left);c.count++;candidates.set(key,c)
   }
   end=Math.max(end,b.right)
  }
 }
 let best
 // Bound the work on pages containing many isolated glyphs or tables.
 for(const c of [...candidates.values()].filter(c=>c.count>=2).sort((a,b)=>b.count-a.count).slice(0,8)){
  const cut=c.x-h*.3,left=[],right=[],cross=[]
  for(const row of rows){
   let l=false,r=false,bridge=false,last=-Infinity
   for(const b of row.items){
    if(b.right<=cut){l=true;last=Math.max(last,b.right)}
    else if(b.left>=cut){r=true;if(b.left-last<h*.5)bridge=true}
    else bridge=true
   }
   if(bridge){cross.push(row.cy);continue}
   if(l)left.push(row.cy)
   if(r)right.push(row.cy)
  }
  // Match vertical neighbours rather than requiring identical baselines.
  let j=0,pairs=0,top=Infinity,bottom=-Infinity
  for(const y of left){
   while(j<right.length&&right[j]<y-h)j++
   if(j===right.length||right[j]>y+h)continue
   top=Math.min(top,y,right[j]);bottom=Math.max(bottom,y,right[j++]);pairs++
  }
  const bridges=cross.filter(y=>y>=top&&y<=bottom).length
  if(pairs<2||bridges>pairs*.4)continue
  const score=pairs-bridges+Math.min(pairs,c.count)*.5
  if(!best||score>best.score)best={cut,score,top,bottom,cross:new Set(cross)}
 }
 if(!best)return
 // Keep full-width abstracts and headings outside the two-column body.
 // Stop at a spanning row or a large vertical break when one side runs short.
 let first=rows.findIndex(row=>row.cy>=best.top),last=rows.findIndex(row=>row.cy>=best.bottom)
 while(first>0&&!best.cross.has(rows[first-1].cy)&&rows[first].cy-rows[first-1].cy<2.5*h)first--
 while(last+1<rows.length&&!best.cross.has(rows[last+1].cy)&&rows[last+1].cy-rows[last].cy<2.5*h)last++
 for(let i=first;i<=last;i++){
  const row=rows[i]
  if(best.cross.has(row.cy))continue
  for(const b of row.items)b.column=b.left<best.cut?1:2
 }
}

// PDF streams may alternate columns even when each paragraph reads vertically.
// Group nearby spans into lines before walking between the two endpoints.
function visualLines(runs,width){
 const lines=[]
 for(const b of runs){
  b.height=b.bottom-b.top;b.cy=(b.top+b.bottom)/2
 }
 const sorted=runs.slice().sort((a,b)=>a.cy-b.cy)
 const rows=[]
 for(const b of sorted){
  let row=rows.at(-1)
  if(!row||b.cy-row.cy>Math.min(row.height,b.height)*.45){
   row={cy:b.cy,height:b.height,items:[]};rows.push(row)
  }
  row.items.push(b)
 }
 for(const row of rows)row.items.sort((a,b)=>a.left-b.left)
 detectColumns(rows,width)
 let order=0
 for(const row of rows){
  let line
  for(const b of row.items){
   if(!line||line.column!==b.column||b.left-line.right>row.height*1.7){
    line={column:b.column,left:b.left,right:b.right,items:[],row,index:lines.length}
    lines.push(line)
   }
   line.right=Math.max(line.right,b.right)
   b.order=order++;b.line=line;line.items.push(b)
  }
 }
 return lines
}
function visualSelection(slot,a,b,lines){
 const from=a.run.line,to=b.run.line
 const bounds=slot.words.getBoundingClientRect(),parts=[],text=[],r=document.createRange()
 const overlaps=(l,v)=>Math.min(l.right,v.right)>Math.max(l.left,v.left)
 for(let i=from.index;i<=to.index;i++){
  const l=lines[i]
  if(from.column&&to.column){
   if(l.column!==from.column)continue
  }else if(l!==from&&l!==to&&!overlaps(l,from)&&!overlaps(l,to))continue
  let line='',right
  for(const run of l.items){
   if(run.order<a.run.order||run.order>b.run.order)continue
   const t=run.span.firstChild
   r.setStart(t,t===a.node?a.start:0);r.setEnd(t,t===b.node?b.end:t.length)
   const rect=r.getBoundingClientRect()
   if(!rect.width||!rect.height)continue
   if(line&&rect.left-right>run.height*.12&&!/\s$/.test(line))line+=' '
   line+=r.toString()
   const x=clamp((rect.left-bounds.left)/bounds.width),y=clamp((rect.top-bounds.top)/bounds.height)
   const w=clamp((rect.right-bounds.left)/bounds.width)-x,h=clamp((rect.bottom-bounds.top)/bounds.height)-y
   const last=parts.at(-1)
   if(right!=null&&rect.left-right<run.height*.65&&Math.abs(last[1]-y)<h*.22)last[2]=Math.max(last[2],x+w-last[0])
   else parts.push([x,y,w,h])
   right=rect.right
  }
  if(line.trim())text.push(line.trim())
 }
 if(!parts.length||!text.length)return
 return {id:current.id,page:slot.num,parts,text:text.join('\n'),bounds}
}

// Tablet and desktop controls share the same commands as the compact Android reader.
if(androidUI){
for(const [id,label] of [['comment','Comment'],['type','Text'],['redo','Redo'],['browse','Pages']]){
 const b=commands.get(id)
 if(id==='type'&&androidInput){b.hidden=true;continue}
 b.hidden=false;b.classList.add('ipadExtra');b.lastChild.textContent=label
 tools.insertBefore(b,commands.get(id==='redo'||id==='browse'?'view':'undo'))
}

 if(wideTabs){
  const collectionToggle=$('#organize')
  collectionToggle.replaceChildren(icon('folder'));collectionToggle.ariaLabel='Collections'
  topBar.insertBefore(collectionToggle,fold)
 }
 if(desktopUI)topBar.insertBefore(fullButton,fold)
 if(wideTabs)topBar.insertBefore(uiSwitches[0],fold)
}
const folderInput=el('input','')
folderInput.type='file';folderInput.multiple=true;folderInput.hidden=true
folderInput.setAttribute('webkitdirectory','')
document.body.append(folderInput)
folderInput.onchange=async()=>{
 const files=Array.from(folderInput.files).filter(f=>/\.pdf$/i.test(f.name))
 folderInput.value=''
 if(!files.length)return toast('No PDFs found in this folder')
 await $('#files').onchange({target:{files}})
}
async function importLinkedFolder(){
 const root=await window.showDirectoryPicker({mode:'read'})
 const pending=[[root,root.name]],files=[]
 while(pending.length){
  const [folder,path]=pending.pop()
  for await(const entry of folder.values()){
   if(entry.kind==='directory')pending.push([entry,path+'/'+entry.name])
   else if(/\.pdf$/i.test(entry.name)){
    const file=await entry.getFile()
    file.lumosPath=path+'/'+entry.name; pickedFiles.set(file,entry);files.push(file)
   }
  }
 }
 if(!files.length)return toast('No PDFs found in this folder')
 await $('#files').onchange({target:{files}})
}
const importAll=button('Import all PDFs',()=>{
 if(window.LumosAndroid){window.LumosAndroid.chooseFolder();$('#files').click()}
 else if(ipadUI&&window.showDirectoryPicker)importLinkedFolder().catch(e=>{if(e.name!=='AbortError')toast(e.message)})
 else if('webkitdirectory' in folderInput)folderInput.click()
 else $('#files').click()
})
importAll.id='importAll';importAll.title='Choose a folder and import PDFs from it and its subfolders'
const libraryActions=el('div','');libraryActions.id='libraryActions'
importAll.prepend(icon('download'))
libraryActions.append($('#add'),importAll);$('.intro').before(libraryActions)
async function mirrorDownload(e,bytes){
 try{
  if(window.LumosAndroid){
   if(!window.LumosAndroid.downloaded(e.id,e.title))throw Error('Download copy failed')
  }else if(desktopUI)await nativeCall('downloaded',{id:e.id,title:e.title})
  else if(ipadUI){
   if(!navigator.storage?.getDirectory)return await cacheDownload(e,bytes)
   const root=await navigator.storage.getDirectory()
   const folder=await root.getDirectoryHandle('LumosPDF',{create:true})
   const file=await folder.getFileHandle(e.id+'.pdf',{create:true})
   if(file.createWritable){
    const out=await file.createWritable()
    try{await out.write(bytes);await out.close()}catch(err){await out.abort().catch(()=>{});throw err}
   }else{
    const js='onmessage=async({data:[f,b]})=>{try{const h=await f.createSyncAccessHandle();try{h.truncate(0);if(h.write(b)!==b.length)throw Error();h.flush()}finally{h.close()}postMessage(true)}catch{postMessage(false)}}'
    const url=URL.createObjectURL(new Blob([js],{type:'text/javascript'}))
    const worker=new Worker(url)
    try{await new Promise((resolve,reject)=>{worker.onmessage=e=>e.data?resolve():reject();worker.onerror=reject;worker.postMessage([file,bytes])})}
    finally{worker.terminate();URL.revokeObjectURL(url)}
   }
  }
 }catch{
  if(ipadUI){try{await cacheDownload(e,bytes);return}catch{}}
  toast('Saved in the library. Could not create the extra LumosPDF copy.')
 }
}
// Older WebKit builds use a private cache instead of exposing a filesystem.
async function cacheDownload(e,bytes){
 const folder=await caches.open('LumosPDF')
 await folder.put(new URL('./LumosPDF/'+e.id+'.pdf',location.href),new Response(bytes,{headers:{'Content-Type':'application/pdf'}}))
}
function collectionPath(id){
 const seen=new Set(),names=[]
 while(id&&lists.has(id)&&!seen.has(id)){seen.add(id);names.unshift(lists.get(id));id=parents.get(id)}
 return names.join(' / ')
}
function includesList(id,parent){
 const seen=new Set()
 while(id&&!seen.has(id)){if(id===parent)return true;seen.add(id);id=parents.get(id)}
 return false
}
function chooseParent(id){
 const box=modal('Collection options')
 box.append(button('Folder color',()=>folderPalette(id)),button('Choose what syncs',()=>selectivePanel(id)),el('h3','Move collection to'))
 for(const [parent,title] of [['','Top level'],...lists]){
  if(includesList(parent,id))continue
  box.append(button(parent?collectionPath(parent):title,async()=>{
   await save({type:'list',id,title:lists.get(id),folderColor:folderColors.get(id),parent});close()
  }))
 }
}
function recentBooks(){
 try{return JSON.parse(localStorage.getItem('recentBooks')||'[]').map(id=>books.get(id)).filter(Boolean)}catch{return []}
}
function rememberBook(book){
 localStorage.recentBooks=JSON.stringify([book.id,...recentBooks().map(b=>b.id).filter(id=>id!==book.id)].slice(0,12))
}
function librarySections(){
 const nav=$('#lists'),grid=$('#grid')
 const section=el('section','');section.id='collectionSection'
 section.append(el('h2','Collections'),$('#newlist'))
 const tree=el('div','');tree.className='collectionTree'
 for(const [id] of lists){
  const row=el('div',''),choose=button(collectionPath(id),()=>{favoritesOnly=false;active=id;$('#search').value='';draw()})
  choose.classList.toggle('on',active===id)
  const move=button('⋯',()=>chooseParent(id));move.title=move.ariaLabel='More options for '+lists.get(id)
  const count=[...books.values()].filter(book=>[...book.lists].some(list=>includesList(list,id))).length
  const total=el('small',String(count));total.title=count+' PDFs'
  choose.prepend(folderIcon(id));choose.append(total)
  row.append(choose,move);tree.append(row)
 }
 section.append(tree)
 if(active)section.append(button('＋ New subcollection',()=>newList(null,active)))
 document.querySelector('#collectionSection')?.remove()
 nav.after(section)
 coverObserver.disconnect();coverQueue.length=0
 if(!active&&!favoritesOnly&&!$('#search').value){
  const recent=el('section','');recent.id='recentSection';recent.append(el('h2','Recents'))
  const row=el('div','')
  for(const book of recentBooks()){const b=button('',()=>openBook(book));b.className='recentBook';b.title=book.title;b.append(el('i','PDF'),el('b',book.title),el('small','Page '+book.page));const wrap=el('div',''),more=button('⋯',()=>bookPanel(book));wrap.className='recentItem';more.className='recentOptions';more.title=more.ariaLabel='Options for '+book.title;wrap.append(b,more);row.append(wrap);decorateBook(book,b);queueCover(b,book)}
  if(!row.children.length)row.append(el('small','Recently opened PDFs will appear here.'))
  recent.append(row);$('.intro').before(recent)
 }
}

const coverQueue=[]
let paintingCover=false
const coverObserver=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting&&e.target.isConnected){coverObserver.unobserve(e.target);coverQueue.push(e.target)}
 paintCovers()
},{rootMargin:'180px'})
function queueCover(button,book){
 if(!button.classList.contains('recentBook'))button.classList.add('collectionBook')
 button.dataset.pdf=book.id
 coverObserver.observe(button)
}
async function paintCovers(){
 if(paintingCover)return
 paintingCover=true
 try{
 while(coverQueue.length){
  const button=coverQueue.shift()
  if(!button.isConnected)continue
  let job
  try{
   const data=await api('pdf?id='+button.dataset.pdf)
   if(!button.isConnected)continue
   job=pdf.getDocument(options(data))
   const source=await job.promise,first=await source.getPage(1)
   const v=first.getViewport({scale:1}),view=first.getViewport({scale:Math.min(420/v.width,560/v.height)})
   const thumb=el('canvas','');thumb.width=Math.ceil(view.width);thumb.height=Math.ceil(view.height)
   await first.render({canvasContext:thumb.getContext('2d'),viewport:view}).promise
   if(button.isConnected)button.firstElementChild.replaceWith(thumb)
  }catch{/* Keep the PDF badge if the cover cannot be rendered. */}
  finally{if(job)await job.destroy().catch(()=>{})}
 }
 }finally{paintingCover=false}
}
const libraryAside=$('#library aside')
const navToggle=button('☰',()=>{libraryAside.classList.toggle('navOpen');navToggle.ariaExpanded=String(libraryAside.classList.contains('navOpen'))})
navToggle.id='navToggle';navToggle.ariaLabel='Library and collections';$('#library article header').prepend(navToggle)
const navClose=button('×',()=>libraryAside.classList.remove('navOpen'));navClose.id='navClose';navClose.ariaLabel='Close sidebar'
libraryAside.querySelector('strong').append(navClose)
libraryAside.addEventListener('click',e=>{if(e.target.closest('#lists button,.collectionTree button:first-child'))libraryAside.classList.remove('navOpen')})
document.addEventListener('pointerdown',e=>{if(!libraryAside.contains(e.target)&&!navToggle.contains(e.target))libraryAside.classList.remove('navOpen')})

function aboutLumos(){
 const box=modal('About Lumos')
 const panel=el('section','');panel.className='aboutLumos'
 const badge=el('img','');badge.src=ipadUI?'./icon192.png':'/icon192.png';badge.alt=''
 panel.append(badge,el('h3','Lumos PDF Reader'),el('small','Version '+lumosVersion),el('p','Read, annotate, and organize your PDFs on Windows, Android, and the web. Work offline, write with a pen, and keep your library in sync with optional Google Drive integration.'),el('strong','Created by Elmul'))
 panel.append(button('Third-party licenses',()=>{
  const list=modal('Third-party licenses')
  for(const [name,text] of Object.entries(readerLicenses)){
   const info=el('details',''),body=el('pre',text)
   body.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px'
   info.append(el('summary',name),body);list.append(info)
  }
  list.append(button('Back',aboutLumos))
 }))
 box.append(panel)
}
async function shareDocument(book,bytes){
 if(desktopUI||window.LumosAndroid){
  await nativeCall('share',{title:book.title.replace(/\.pdf$/i,'')||'Document',bytes})
  if(desktopUI)toast('PDF prepared for sharing')
  return
 }
 const file=new File([bytes],book.title.replace(/\.pdf$/i,'')+'.pdf',{type:'application/pdf'})
 const payload={files:[file],title:book.title}
 if(navigator.canShare?.({files:[file]})){
  const send=()=>navigator.share(payload)
  try{await send();return}catch(e){if(e.name==='AbortError')return}
  const box=modal('Share PDF')
  box.append(el('p',file.name),button('Share PDF',async()=>{
   try{await send();close()}catch(e){if(e.name!=='AbortError')toast('Sharing unavailable. Use Save As instead.')}
  }))
 }else{
  const box=modal('Share PDF')
  box.append(el('p','This browser cannot share PDF files directly. Use Save As to attach a copy in another app.'),button('Save As…',()=>{close();window.lumos.exportFile({bytes,title:book.title,id:book.id,asCopy:true})}))
 }
}
paths.share='M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2'
paths.info='M12 11v6m0-10v.5M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0'
if(androidUI){
 const shareButton=toolButton('sharePdf','Share PDF',()=>exportMarked(false,true))
 shareButton.append(icon('share'));topBar.insertBefore(shareButton,fold)

}
if(androidUI&&!wideTabs){
 const root=document.documentElement
 root.classList.add('readingPhone')
 let timer,last=0,direction=0,travel=0
 function island(){
  clearTimeout(timer);bar.classList.remove('atRest')
  timer=setTimeout(()=>bar.classList.add('atRest'),1500)
 }
 function reveal(){
  root.classList.remove('readingDown');island()
 }
 function measure(){
  if(readerRoot.hidden)return
  root.style.setProperty('--readerHead',(topBar.offsetHeight+tools.offsetHeight)+'px')
 }
 new ResizeObserver(measure).observe(topBar)
 new ResizeObserver(measure).observe(tools)
 new MutationObserver(()=>{
  if(!readerRoot.hidden){last=0;travel=0;reveal();measure()}
 }).observe(readerRoot,{attributes:true,attributeFilter:['hidden']})
 scroller.addEventListener('scroll',()=>{
  const y=scroller.scrollTop,dy=y-last;last=y
  if(gesture||loading||desk.querySelector('.scrollRail.dragging')||writing||marker||editor||typingMode||!findBox.hidden||!dy)return
  island()
  if(Math.sign(dy)!==direction){direction=Math.sign(dy);travel=0}
  travel+=Math.abs(dy)
  if(y<10||direction<0&&travel>=5)root.classList.remove('readingDown')
  else if(direction>0&&travel>=18&&y>20)root.classList.add('readingDown')
 },{passive:true})
 bar.addEventListener('pointerdown',island)
 bar.addEventListener('focusout',island)
 scroller.addEventListener('click',e=>{if(!writing&&!marker&&!editor&&!eraseMode&&getSelection().isCollapsed)reveal()})
 scroller.addEventListener('touchstart',e=>{if(e.touches.length===2)island()},{passive:true})
}

function folderIcon(id){
 const f=el('span','');f.className='folderArt';f.ariaHidden='true'
 f.style.setProperty('--folder',folderColors.get(id)||'#0e1a40')
 return f
}
function folderPalette(id){
 const box=modal('Folder color'),row=el('div','')
 row.className='folderPalette'
 async function change(folderColor){
  await save({type:'list',id,title:lists.get(id),parent:parents.get(id)||'',folderColor});close()
 }
 const color=folderColors.get(id)||'#0e1a40'
 for(const [name,c] of Object.entries({'Ravenclaw blue':'#0e1a40',Ocean:'#136499',Emerald:'#11725d',Gold:'#b27514',Crimson:'#a23644',Violet:'#7753aa',Slate:'#566275'})){
  const b=button(color===c?'✓':'',()=>change(c));b.title=b.ariaLabel=name;b.style.background=c;row.append(b)
 }
 const custom=el('input','');custom.type='color';custom.value=color;custom.ariaLabel='Custom folder color'
 box.append(el('p',lists.get(id)),row,actions(custom,button('Use custom color',()=>change(custom.value))))
}
function renderGallery(home,count){
 for(const n of document.querySelectorAll('#collectionGallery,#expandBooks,#folderHeader'))n.remove()
 const intro=$('.intro')
 if(active){
  const head=el('div','');head.id='folderHeader'
  const more=button('⋯',()=>chooseParent(active));more.title=more.ariaLabel='Collection options'
  head.append(folderIcon(active),more)
  intro.before(head)
 }
 if(!home)return
 const gallery=el('section','');gallery.id='collectionGallery'
 $('#grid').after(gallery)
 if(count>5){
  const more=button(expandedLibrary?'Show less':'Show all',()=>{expandedLibrary=!expandedLibrary;draw()})
  more.id='expandBooks';more.ariaExpanded=String(expandedLibrary);gallery.before(more)
 }
 const head=el('div','');head.append(el('h2','Collections'),button('＋ New collection',()=>newList()))
 const cards=el('div','');cards.className='folderCards';gallery.append(head,cards)
 for(const [id,name] of lists){
  const tile=el('div',''),open=button('',()=>{active=id;draw();$('#libraryActions').scrollIntoView({block:'start'})})
  const total=[...books.values()].filter(b=>[...b.lists].some(list=>includesList(list,id))).length
  open.title=collectionPath(id)
  open.append(folderIcon(id),el('b',name),el('small',total+(total===1?' PDF':' PDFs')))
  const options=button('⋯',()=>chooseParent(id));options.title=options.ariaLabel='More options for '+name
  tile.append(open,options);cards.append(tile)
 }
}

// Read actual glyph positions, including embedded fonts, hex strings and TJ arrays.
// Keep the original bytes untouched and rebuild edited pages from the same source.
let enginePromise
async function engine(){
 if(!enginePromise)enginePromise=import('./vendor/wasm/mupdf.js').catch(e=>{enginePromise=null;throw e})
 return enginePromise
}
function lineData(page){
 const lines=[],bounds=page.getBounds(),W=bounds[2]-bounds[0],H=bounds[3]-bounds[1]
 const structured=page.toStructuredText('preserve-whitespace')
 let group
 try{
 structured.walk({
 beginLine(box,mode,dir){group={chars:[],dir}},
 onChar(c,p,font,size,q,ink){
 if(!group||!c)return
 const x=[q[0],q[2],q[4],q[6]],y=[q[1],q[3],q[5],q[7]]
 const rgb=ink.length===1?[ink[0],ink[0],ink[0]]:ink.slice(0,3)
 const color='#'+rgb.map(n=>Math.round(clamp(n)*255).toString(16).padStart(2,'0')).join('')
 group.chars.push({c,p,size,color,face:font.isSerif()?'Times New Roman':'Arial',bold:font.isBold(),italic:font.isItalic(),l:Math.min(...x),r:Math.max(...x),t:Math.min(...y),b:Math.max(...y)})
 },
 endLine(){
 const all=group.chars,valid=all.filter(g=>g.c.trim()&&g.size>0)
 if(!valid.length)return
 const first=valid[0],original=all.map(g=>g.c).join('').trim()
 const left=Math.min(...valid.map(g=>g.l)),right=Math.max(...valid.map(g=>g.r)),top=Math.min(...valid.map(g=>g.t)),bottom=Math.max(...valid.map(g=>g.b))
 if(!(right>left&&bottom>top))return
 const vertical=Math.abs(group.dir[1])>.05
 if(vertical||group.dir[0]<.95)return
 const mid=(top+bottom)/2,half=Math.min(first.size*.12,(bottom-top)*.2)
 const pad=Math.min((right-left)*.15,first.size*.1)
 lines.push({original,number:lines.length,x:(left-bounds[0])/W,y:(top-bounds[1])/H,w:(right-left)/W,h:(bottom-top)/H,baseline:(first.p[1]-bounds[1])/H,size:first.size,color:first.color,face:first.face,bold:first.bold,italic:first.italic,cut:[left+pad,mid-half,right-pad,mid+half]})
 }
 })
 }finally{structured.destroy()}
 return lines
}
async function originalLines(t,num){
 t.lineCache??=new Map()
 if(t.lineCache.has(num))return t.lineCache.get(num)
 const source=t.legacySource||t.original,mu=await engine()
 if(!t.muDoc){
 const bytes=await source.getData()
 if(!t.muDoc)t.muDoc=mu.Document.openDocument(bytes,'application/pdf')
 }
 const p=t.muDoc.loadPage(num-1)
 try{
 const lines=lineData(p);t.lineCache.set(num,lines);return lines
 }finally{p.destroy()}
}
async function prepareLines(slot){
 const t=opened.get(current?.id),words=slot.words
 if(!words||!slot.ready||typingMode!=='change'||!t)return
 try{
 const runs=await originalLines(t,slot.num)
 if(!words.isConnected||slot.words!==words||current!==t.book||typingMode!=='change')return
 const changes=new Map([...current.marks.values()].filter(m=>m.kind==='nativeText'&&m.engine==='lines'&&m.page===slot.num).map(m=>[m.number,m]))
 slot.querySelectorAll('.lineTarget').forEach(n=>n.remove())
 for(const run of runs){
 const existing=changes.get(run.number),target=el('span',existing?.text??run.original)
 target.className='lineTarget editableLine'
 target.lineInfo={engine:'lines',original:run.original,number:run.number,mark:existing?.mark,face:run.face,color:run.color,actualSize:run.size}
 Object.assign(target.style,{left:run.x*100+'%',top:run.y*100+'%',width:run.w*100+'%',height:run.h*100+'%'})
 slot.append(target)
 }
 if(!runs.length&&slot===activeSlot)toast('No editable horizontal text on this page. Image-only scans need OCR.')
 }catch(e){if(slot===activeSlot)toast('Could not read text. '+e.message);console.error(e)}
}
async function rewriteLines(bytes,changes,original){
 const mu=await engine(),working=mu.Document.openDocument(bytes,'application/pdf'),draw=[]
 let revised
 try{
 for(const num of new Set(changes.map(m=>m.page))){
 const p=working.loadPage(num-1)
 try{
 const runs=lineData(p)
 for(const m of changes.filter(m=>m.page===num)){
 const line=runs[m.number]
 if(!line||m.original!==line.original)throw Error('Original line changed. Undo this edit and select the line again.')
 const ann=p.createAnnotation('Redact')
 ann.setRect(line.cut);ann.applyRedaction(0,0,0,0)
 draw.push({line,num,text:m.text})
 }
 }finally{p.destroy()}
 }
 const buf=working.saveToBuffer('compress')
 revised=buf.asUint8Array().slice();buf.destroy()
 }finally{working.destroy()}
 const lib=PDFLib,out=await lib.PDFDocument.load(revised),fonts=new Map()
 for(const {num,line:l,text} of draw){
 if(!text)continue
 const page=out.getPage(num-1),v=(await original.getPage(num)).getViewport({scale:1}),unit=1/(v.userUnit||1)
 const at=(x,y)=>{const [u,w]=v.convertToPdfPoint(x,y);return {x:u,y:w}}
 const rotate=lib.degrees(v.rotation)
 const times=l.face==='Times New Roman',fontName=times?(l.bold?(l.italic?'Times-BoldItalic':'Times-Bold'):(l.italic?'Times-Italic':'Times-Roman')):('Helvetica'+(l.bold?(l.italic?'-BoldOblique':'-Bold'):(l.italic?'-Oblique':'')))
 if(!fonts.has(fontName))fonts.set(fontName,await out.embedFont(fontName))
 const font=fonts.get(fontName),width=l.w*v.width
 const color=lib.rgb(...l.color.slice(1).match(/../g).map(x=>parseInt(x,16)/255))
 let size=l.size*unit
 try{size=Math.min(size,width*unit/font.widthOfTextAtSize(text,1))}
 catch{
 const c=document.createElement('canvas').getContext('2d');c.font=l.size+'px "'+l.face+'"'
 await printText({...l,font:l.face,text,size:Math.min(l.size,l.size*width/Math.max(1,c.measureText(text).width))},out,page,v,at,unit,rotate)
 continue
 }
 page.drawText(text,{...at(l.x*v.width,l.baseline*v.height),font,size,color,rotate})
 }
 return out.save()
}
// Browsing a collection never changes file membership.
const collectionMenu=el('section','')
collectionMenu.id='collectionMenu';collectionMenu.hidden=true
readerRoot.append(collectionMenu)
const collectionToggle=$('#organize')
collectionToggle.setAttribute('aria-controls','collectionMenu')
collectionToggle.title='Browse collections'
const expandedCollections=new Set()
function closeCollections(){
 collectionMenu.hidden=true;collectionToggle.setAttribute('aria-expanded','false')
}
function listCollections(){
 const oldScroll=collectionMenu.scrollTop
 collectionMenu.replaceChildren(el('h2','Collections'))
 if(!lists.size)collectionMenu.append(el('p','Create a collection in the library, then choose Add to collection beside a PDF.'))
 for(const [id,title] of lists){
 const section=el('details',''),heading=el('summary','')
 const files=[...books.values()].filter(b=>[...b.lists].some(child=>includesList(child,id)))
 heading.append(el('span',collectionPath(id)),el('small',String(files.length)))
 section.append(heading);section.open=expandedCollections.has(id)
 section.ontoggle=()=>{if(section.isConnected){if(section.open)expandedCollections.add(id);else expandedCollections.delete(id)}}
 if(!files.length)section.append(el('p','No PDFs yet. Use Add to collection in the library.'))
 for(const b of files){
 const item=button(b.title,()=>{closeCollections();openBook(b)})
 item.className='collectionFile';item.classList.toggle('currentFile',current===b)
 item.title=opened.has(b.id)?'Switch to open tab':'Open in a new tab'
 section.append(item)
 }
 collectionMenu.append(section)
 }
 collectionMenu.scrollTop=oldScroll
}
collectionToggle.onclick=()=>{
 if(!collectionMenu.hidden){closeCollections();return}
 listCollections();collectionMenu.hidden=false
 const r=collectionToggle.getBoundingClientRect()
 collectionMenu.style.top=r.bottom+6+'px'
 collectionToggle.setAttribute('aria-expanded','true')
}
document.addEventListener('pointerdown',e=>{
 if(!collectionToggle.contains(e.target)&&!collectionMenu.contains(e.target))closeCollections()
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCollections()})


// Reader navigation and views
let spread=false,annotationsOff=false,favoritesOnly=false,placement=null
const visitedPages=[]
function resetReading(){
 closeDock()
 visitedPages.length=0
 annotationsOff=false
 scroller.classList.remove('marksOff')
}
function toggleAnnotations(){
 close();setMarker(false);finishComment()
 annotationsOff=!annotationsOff
 scroller.classList.toggle('marksOff',annotationsOff)
}
function toggleSpread(){
 if(!bookButton)return
 if(dialog.open)close();spread=!spread;syncBookButton()
 if(spread){continuous=true;fitPage=false}
 updateMode();render()
}
function jumpToPage(n,remember=true){
 if(!Number.isInteger(n)||n<1||n>doc.numPages)return
 if(remember)visitedPages.push({page,x:scroller.scrollLeft,y:scroller.scrollTop})
 page=n;current.page=n;rememberPage()
 return render()
}
async function backToPage(){
 const last=visitedPages.pop()
 if(!last)return library()
 await jumpToPage(last.page,false)
 scroller.scrollTo(last.x,last.y)
}
async function followTarget(target,direct=false,outline=false){
 if(target.url){
  let url
  try{url=new URL(target.url)}catch{return}
  if(!['http:','https:'].includes(url.protocol))return toast('Unsupported link')
  if(!direct&&!confirm('Open this link in your browser?\n\n'+url.href))return
  if(desktopUI||window.LumosAndroid)await nativeCall('openLink',url.href)
  else window.open(url.href,'_blank','noopener,noreferrer')
  return
 }
 const source=doc
 try{
  const dest=typeof target.dest==='string'?await source.getDestination(target.dest):target.dest
  const index=dest?(Number.isInteger(dest[0])?dest[0]:await source.getPageIndex(dest[0])):({FirstPage:0,LastPage:source.numPages-1,PrevPage:page-2,NextPage:page})[target.action]
  if(source!==doc)return
  if(!Number.isInteger(index)||index<0||index>=source.numPages)throw Error()
  if(!outline&&!confirm('Go to page '+(index+1)+'?'))return
  await jumpToPage(index+1)
  if(doc!==source||page!==index+1||!dest)return
  const y=dest[1]?.name==='XYZ'?dest[3]:['FitH','FitBH'].includes(dest[1]?.name)?dest[2]:null
  if(Number.isFinite(y)){
   const s=activeSlot,view=(await source.getPage(index+1)).getViewport({scale:1})
   if(s.isConnected)scroller.scrollTop=s.offsetTop+view.convertToViewportPoint(0,y)[1]*s.offsetHeight/view.height-parseFloat(getComputedStyle(scroller).paddingTop)
  }
 }catch{toast('This PDF destination is unavailable.')}
}
function addPageLinks(s,items,v){
 for(const a of items){
  if(a.subtype!=='Link'||!a.rect||!(a.url||a.dest||a.action))continue
  if(a.url&&!/^https?:\/\//i.test(a.url))continue
  const [x,y]=v.convertToViewportPoint(a.rect[0],a.rect[1]),[X,Y]=v.convertToViewportPoint(a.rect[2],a.rect[3])
  const n=button('',e=>{e.stopPropagation();followTarget(a,e.ctrlKey||e.metaKey)})
  n.className='pdfJump';n.linkTarget=a
  n.title=n.ariaLabel=a.url||'Go to reference'
  Object.assign(n.style,{left:Math.min(x,X)*100/v.width+'%',top:Math.min(y,Y)*100/v.height+'%',width:Math.abs(x-X)*100/v.width+'%',height:Math.abs(y-Y)*100/v.height+'%'})
  s.append(n)
 }
}
async function outlinePanel(host){
 const tree=el('section',''),source=doc
 const box=host instanceof HTMLElement?host:modal('Table of contents')
 box.append(tree);tree.textContent='Loading…'
 try{
  const outline=await source.getOutline()
  if(!tree.isConnected)return
  tree.replaceChildren()
  if(visitedPages.length)tree.append(button('← Previous location',()=>{close();backToPage()}))
  function branch(items,parent){
   for(const entry of items){
    const title=button(entry.title||'Untitled',()=>{close();followTarget(entry,false,true)})
    if(entry.items?.length){
     const group=el('details',''),summary=el('summary','')
     if(entry.dest||entry.url)summary.append(title);else summary.textContent=entry.title
     group.append(summary);parent.append(group);branch(entry.items,group)
    }else parent.append(title)
   }
  }
  if(outline?.length)branch(outline,tree)
  else tree.append(el('p','This PDF has no embedded table of contents.'),button('Bookmarks',()=>$('#bookmarks').click()),button('Thumbnails',()=>$('#browse').click()))
 }catch{tree.textContent='Could not read this outline.'}
}
async function reflowPage(n){
 const source=doc,box=modal('Reading mode'),content=el('article','Loading…')
 content.className='readingText'
 const size=d=>{localStorage.reflowSize=String(Math.max(14,Math.min(36,(+localStorage.reflowSize||19)+d)));content.style.fontSize=localStorage.reflowSize+'px'}
 size(0)
 const nav=actions(button('A−',()=>size(-2)),button('A+',()=>size(2)),button('View PDF',()=>{close();jumpToPage(n)}))
 const next=button('Next →',()=>reflowPage(n+1)),prev=button('← Previous',()=>reflowPage(n-1))
 prev.disabled=n<=1;next.disabled=n>=source.numPages
 const heading=el('div',current.title),progress=el('progress','')
 heading.className='readingTitle';progress.max=source.numPages;progress.value=n;progress.ariaLabel='Reading progress'
 nav.classList.add('readingNav')
 box.append(heading,progress,nav,content,actions(prev,el('span',n+' / '+source.numPages),next))
 box.scrollTop=0
 try{
  const data=await (await source.getPage(n)).getTextContent()
  let line='',last
  content.replaceChildren()
  function flush(){if(line.trim())content.append(el('p',line.trim()));line=''}
  for(const i of data.items){
   if(!i.str)continue
   if(last&&Math.abs(last.transform[5]-i.transform[5])>Math.max(last.height,i.height)*1.7)flush()
   if(last&&last.hasEOL&&line.endsWith('-'))line=line.slice(0,-1)
   else if(last&&(last.hasEOL||i.transform[4]-last.transform[4]-last.width>i.height*.12))line+=' '
   line+=i.str;last=i
  }
  flush()
  if(!content.childNodes.length)content.textContent='No selectable text on this page. Scans need OCR.'
 }catch{content.textContent='This page could not be read.'}
}
function shortMenu(e,entries){
 e.preventDefault();e.stopImmediatePropagation();hideMenu()
 menu.replaceChildren()
 for(const [label,fn] of entries)menu.append(button(label,()=>{hideMenu();fn()}))
 menu.hidden=false
 menu.style.left=Math.max(4,Math.min(innerWidth-menu.offsetWidth-6,e.clientX))+'px'
 menu.style.top=Math.max(4,Math.min(innerHeight-menu.offsetHeight-6,e.clientY))+'px'
}
scroller.addEventListener('contextmenu',e=>{
 if(e.target.closest('input,textarea,[contenteditable=true]'))return
 const link=e.target.closest('.pdfJump')?.linkTarget
 if(link)return shortMenu(e,[['Open',()=>followTarget(link)],['Copy link',()=>navigator.clipboard.writeText(link.url||location.href.split('#')[0]+'#page='+page)]])
 const data=readSelection()
 if(data){e.preventDefault();e.stopImmediatePropagation();showMenu(data,e.clientX,e.clientY);return}
 const slot=e.target.closest('.sheet')||activeSlot
 if(!slot?.ready)return
 const existing=current.marks.get(e.target.closest('[data-mark]')?.dataset.mark)
 const hits=existing?[existing]:marksAt(slot,e)
 if(hits.length){
  e.preventDefault();e.stopImmediatePropagation()
  const m=hits[0]
  if(m.kind==='comment'||m.kind==='textbox')return shortMenu(e,[['Edit',()=>{if(m.kind==='comment')openComment(slot,m,true);else beginTyping(slot,m)}],['Delete',()=>removeSelected(m)]])
  return pickMark(slot,m,e,hits)
 }
 const run=e.target.closest('[data-run]')
 if(run?.firstChild){
  const r=document.caretRangeFromPoint?.(e.clientX,e.clientY)
  if(r&&run.contains(r.startContainer)){
   const sel=getSelection();sel.removeAllRanges();sel.addRange(r)
   sel.modify?.('move','backward','word');sel.modify?.('extend','forward','word')
   const d=readSelection()
   if(d){e.preventDefault();e.stopImmediatePropagation();showMenu(d,e.clientX,e.clientY);return}
  }
 }
 const b=slot.getBoundingClientRect()
 const opts=[['Back',backToPage],['Go to page…',()=>{const input=el('input','');input.type='number';input.value=page;modal('Go to page').append(input,button('Go',()=>{close();jumpToPage(+input.value)}))}],['View',phoneView],['Add comment',()=>openComment(slot,{id:current.id,type:'note',kind:'comment',page:slot.num,mark:uuid(),x:clamp((e.clientX-b.left)/b.width),y:clamp((e.clientY-b.top)/b.height),text:''},false)]]
 if(desktopUI||windowsMouse)opts.push(['Print preview',printPdf])
 shortMenu(e,opts)
},true)
document.addEventListener('keydown',e=>{
 if(!current||dialog.open)return
 if(e.altKey&&e.key==='ArrowLeft'){e.preventDefault();e.stopImmediatePropagation();backToPage()}
 if((desktopUI||windowsMouse)&&e.ctrlKey&&e.key.toLowerCase()==='p'){
  e.preventDefault();if(!e.repeat)printPdf()
 }
},true)


// Rectangular annotations stay in normalized page coordinates.
function cancelPlacement(){
 placement?.preview?.remove()
 placement=null;scroller.classList.remove('placing')
}
function startPlacement(props){
 closeMarkup();close();setMarker(false)
 if(annotationsOff)toggleAnnotations()
 if(props.shape)localStorage.shapeColor=props.color
 placement=props;scroller.classList.add('placing')
 toast(props.shape?(window.LumosAndroid||navigator.maxTouchPoints?'Drag to draw. Tap Select to finish.':'Drag to draw. Press Esc to finish.'):'Drag on a page to place the image.')
}
Object.assign(paths,{
 Line:'M4 20 20 4',Arrow:'M4 20 20 4M9 4h11v11',
 Rectangle:'M3 5h18v14H3z',Ellipse:'M22 12a10 7 0 1 1-20 0 10 7 0 1 1 20 0'
})
function shapeDropdown(){
 const box=el('div',''),choices=el('div',''),swatches=el('div','')
 const options=markupPanel.querySelector('.markOptions')
 const toggle=phoneAction('Shapes','Rectangle',()=>expand(box.hidden))
 toggle.id='shapeToggle';toggle.ariaLabel='Shapes & lines';toggle.setAttribute('aria-controls','shapeOptions')
 box.id='shapeOptions';choices.className='shapeChoices'
 function expand(on){
  box.hidden=!on;toggle.setAttribute('aria-expanded',String(on))
  options.hidden=true
  for(const arrow of markupPanel.querySelectorAll('.markArrow'))arrow.ariaExpanded='false'
 }
 let color=placement?.color||localStorage.shapeColor||'#2257db'
 const size=el('select','');size.ariaLabel='Stroke width'
 for(const n of penSizes)size.add(new Option(n+' pt',n,false,n===(placement?.weight||Number(localStorage.shapeWidth)||penSize)))
 function configure(){
  localStorage.shapeColor=color;localStorage.shapeWidth=size.value
 }
 size.onchange=configure
 function update(c){color=c;swatches.replaceChildren(colors(c,v=>{update(v);configure()}))}
 update(color)
 for(const shape of ['Line','Arrow','Rectangle','Ellipse']){
  const b=toolButton('draw'+shape,shape,()=>{configure();startPlacement({kind:'shape',shape,color,weight:+size.value})})
  b.append(icon(shape));choices.append(b)
 }
 choices.append(size);box.append(choices,swatches)
 markupPanel.querySelector('.phoneMarkKinds').append(toggle);markupPanel.append(box);expand(false)
}
function finishPlacement(){
 const p=placement
 if(!p?.shape)return cancelPlacement()
 p.preview?.remove()
 placement={kind:'shape',shape:p.shape,color:p.color,weight:p.weight}
}
function insertPicture(){
 const input=el('input','');input.type='file';input.accept='image/png,image/jpeg,image/webp'
 input.onchange=async()=>{
  if(!input.files.length)return
  try{
   const image=await createImageBitmap(input.files[0]),canvas=el('canvas','')
   const factor=Math.min(1,1440/Math.max(image.width,image.height))
   canvas.width=Math.max(1,Math.round(image.width*factor));canvas.height=Math.max(1,Math.round(image.height*factor))
   const ctx=canvas.getContext('2d')
   ctx.drawImage(image,0,0,canvas.width,canvas.height);image.close()
   let data=canvas.toDataURL('image/png')
   if(data.length>900000){ctx.globalCompositeOperation='destination-over';ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);data=canvas.toDataURL('image/jpeg',.8)}
   if(data.length>1500000)throw Error()
   startPlacement({kind:'image',image:data,ratio:canvas.width/canvas.height})
  }catch{toast('Try a smaller PNG or JPEG image.')}
 }
 input.click()
}
function objectPath(m,w,h){
 const [x,y,a,b]=m.rect,left=x*w,top=y*h,right=(x+a)*w,bottom=(y+b)*h
 if(m.shape==='Rectangle')return 'M '+left+' '+top+' H '+right+' V '+bottom+' H '+left+' Z'
 if(m.shape==='Ellipse'){
  const cx=(left+right)/2,cy=(top+bottom)/2,dx=a*w*.276142,dy=b*h*.276142
  return ['M',left,cy,'C',left,cy-dy,cx-dx,top,cx,top,'C',cx+dx,top,right,cy-dy,right,cy,'C',right,cy+dy,cx+dx,bottom,cx,bottom,'C',cx-dx,bottom,left,cy+dy,left,cy,'Z'].join(' ')
 }
 const x1=m.reverseX?right:left,x2=m.reverseX?left:right,y1=m.reverseY?bottom:top,y2=m.reverseY?top:bottom
 let d=['M',x1,y1,'L',x2,y2].join(' ')
 const angle=Math.atan2(y2-y1,x2-x1),len=Math.min(Math.hypot(x2-x1,y2-y1)*.45,7+2*m.weight)
 if(m.shape==='Arrow')for(const t of [-.5,.5])d+=[' M',x2,y2,'L',x2-len*Math.cos(angle+t),y2-len*Math.sin(angle+t)].join(' ')
 return d
}
function drawObject(slot,m){
 const [x,y,a,b]=m.rect,base=slot.base
 let n
 if(m.kind==='image'){
  if(!/^data:image\/(png|jpeg);base64,/.test(m.image))return
  n=el('img','');n.src=m.image;n.draggable=false
  Object.assign(n.style,{left:x*100+'%',top:y*100+'%',width:a*100+'%',height:b*100+'%'})
 }else{
  n=svgNode('svg');n.setAttribute('viewBox','0 0 '+base.width+' '+base.height)
  n.setAttribute('preserveAspectRatio','none')
  const path=svgNode('path');path.setAttribute('d',objectPath(m,base.width,base.height))
  path.setAttribute('fill','none');path.setAttribute('stroke',/^#[0-9a-f]{6}$/i.test(m.color)?m.color:'#16745a')
  path.setAttribute('stroke-width',m.weight);n.append(path)
 }
 n.classList.add('placedObject');n.dataset.mark=m.mark
 slot.append(n);return n
}
scroller.addEventListener('pointerdown',e=>{
 if(!placement||placement.pointer!=null||e.button!==0||!e.isPrimary)return
 const slot=e.target.closest('.sheet')
 if(!slot?.ready)return
 e.stopImmediatePropagation();e.preventDefault();slot.setPointerCapture(e.pointerId)
 const r=slot.getBoundingClientRect()
 Object.assign(placement,{slot,r,x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,pointer:e.pointerId})
},true)
function placePreview(e){
 const p=placement
 if(!p||p.pointer!==e.pointerId)return
 const {slot,r,x,y,kind,shape,image,color,weight,ratio}=p
 const X=clamp((e.clientX-r.left)/r.width),Y=clamp((e.clientY-r.top)/r.height)
 let w=Math.abs(x-X),h=Math.abs(y-Y)
 if(image){
  if(w<.005&&h<.005){w=Math.min(.35,1-x);h=1-y}
  w=Math.min(w,h*ratio*r.height/r.width);h=w*r.width/r.height/ratio
 }
 p.mark={type:'highlight',kind,shape,image,color,weight,id:current.id,page:slot.num,mark:p.mark?.mark||uuid(),style:shape||'Image',rect:[X<x?x-w:x,Y<y?y-h:y,w,h],reverseX:X<x,reverseY:Y<y}
 p.preview?.remove();p.preview=drawObject(slot,p.mark)
}
scroller.addEventListener('pointermove',placePreview)
scroller.addEventListener('pointercancel',e=>{if(placement?.pointer===e.pointerId)finishPlacement()})
scroller.addEventListener('pointerup',e=>{
 if(placement?.pointer!==e.pointerId)return
 placePreview(e);const m=placement.mark;finishPlacement();skipClick=true
 if(Math.max(...m.rect.slice(2))>.002)save(m)
},true)
function objectHits(slot,e){
 const r=slot.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 return [...current.marks.values()].reverse().filter(m=>{
  if(m.page!==slot.num||!['shape','image'].includes(m.kind))return false
  const [a,b,w,h]=m.rect
  if(x<a-6/r.width||x>a+w+6/r.width||y<b-6/r.height||y>b+h+6/r.height)return false
  if(m.kind==='image')return true
  const path=slot.querySelector('[data-mark="'+m.mark+'"] path')
  if(!path)return false
  const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(path.getScreenCTM().inverse())
  const old=path.getAttribute('stroke-width')
  path.setAttribute('stroke-width',Number(old)+10*slot.base.width/r.width)
  const hit=path.isPointInStroke(point);path.setAttribute('stroke-width',old);return hit
 })
}
// Variable-width outline from the actual stylus samples, shared by SVG and PDF.
function pressurePath(m,points,w,h){
 const count=points.length/2,left=[],right=[]
 for(let i=0;i<count;i++){
  const j=Math.max(i-1,0)*2,k=Math.min(i+1,count-1)*2
  const a=Math.atan2((points[k+1]-points[j+1])*h,(points[k]-points[j])*w)
  const p=m.pressures[Math.round(i*(m.pressures.length-1)/Math.max(1,count-1))]??.5
  const radius=m.weight*(.18+.85*clamp(p))
  const x=points[2*i]*w/10000,y=points[2*i+1]*h/10000
  for(const side of [-1,1])(side<0?left:right).push([x+side*radius*Math.sin(a),y-side*radius*Math.cos(a)])
 }
 const border=left.concat(right.reverse())
 let d='M '+border[0].join(' ')
 for(let i=0;i<border.length;i++){
  const [x,y]=border[i],[a,b]=border[(i+1)%border.length]
  d+=' Q '+x+' '+y+' '+(a+x)/2+' '+(b+y)/2
 }
 return d+' Z'
}
function printPdf(){
 if(dialog.open)close()
 return exportMarked(false,false,true)
}
async function printBytes(data){
 const job=pdf.getDocument(options(data.slice())),root=el('section','')
 root.id='printPages';document.body.append(root)
 try{
  const src=await job.promise
  if(!await previewPages(src))return
  if(window.LumosAndroid)return await nativeCall("print",{bytes:data,title:current.title,pages:src.numPages})
  for(let i=1;i<=src.numPages;i++){
   const p=await src.getPage(i),v=p.getViewport({scale:1.7}),canvas=el('canvas','')
   canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height)
   await p.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise
   const img=el('img','');img.src=canvas.toDataURL('image/jpeg',.94);root.append(img);await img.decode()
   canvas.width=0;p.cleanup()
  }
  if(desktopUI)await nativeCall('print',null)
  else window.print()
 }finally{root.remove();await job.destroy()}
}

// Library actions and local revision log
function resetProfileUI(){favoritesOnly=false;visitedPages.length=0;if(dialog.open)close()}
function libraryExtras(nav){
 const favorite=button('☆ Favorites',()=>{favoritesOnly=true;active='';$('#search').value='';draw()})
 favorite.classList.toggle('on',favoritesOnly)
 favorite.append(el('small',String([...books.values()].filter(b=>b.favorite).length)))
 nav.append(favorite)

}
const librarySearchAction=button('Search inside PDFs',librarySearch)
librarySearchAction.id='librarySearchAction';librarySearchAction.prepend(icon('find'))
$('#library article header').after(librarySearchAction)
$('#search').placeholder='Search titles and tags · Enter for text'
$('#search').addEventListener('keydown',e=>{if(e.key==='Enter')librarySearch()})
function saveMetadata(b,changes){
 return save({id:b.id,type:'meta',tags:b.tags||[],favorite:!!b.favorite,modified:Date.now(),...changes})
}
function bookActions(b){
 return [['Open',()=>{close();openBook(b)}],[b.favorite?'Remove favorite':'☆ Favorite',()=>saveMetadata(b,{favorite:!b.favorite})],['File location',()=>bookPanel(b)],['Tags',()=>tagsPanel(b)],['Sync',()=>selectivePanel(b.id)],['History',()=>historyPanel(b)],...(installed?[['Remove from Library',()=>removePanel(b,false)],['Delete PDF…',()=>removePanel(b,true)]]:[])]
}
function decorateBook(b,cover,card){
 cover.classList.toggle('openBook',opened.has(b.id))
 if(b.favorite)cover.querySelector('b').prepend('★ ')
 if(b.tags?.length){
  const badge=el('span',' '+b.tags.map(t=>'#'+t).join(' '))
  badge.className='bookTags';badge.title=b.tags.join(', ');cover.querySelector('b').append(badge)
 }
 cover.oncontextmenu=e=>shortMenu(e,bookActions(b))
 if(card){
  const info=button('⋯',()=>bookPanel(b))
  info.title=info.ariaLabel='Options for '+b.title;info.className='bookOptions'
  card.querySelector('header').append(info)
 }
}
function bookPanel(b){
 const box=modal(b.title)
 showLocation(box,b)
 if(current===b)box.append(phoneAction('Table of contents','contents',outlinePanel))
 box.append(el('p',b.modified?'Last modified '+new Date(b.modified).toLocaleString():'No recorded edits'))
 for(const [label,fn] of bookActions(b))if(label!=='File location'&&(label!=='Open'||!current))box.append(button(label,()=>{close();fn()}))
}
function tagsPanel(b){
 const box=modal('Tags'),input=el('input','')
 input.placeholder='Study, Physics, Review';input.value=(b.tags||[]).join(', ');input.maxLength=300
 const done=button('Save tags',async()=>{
  const tags=[...new Set(input.value.split(',').map(t=>t.trim().replace(/^#/,'')).filter(Boolean))]
  await saveMetadata(b,{tags});close()
 })
 input.onkeydown=e=>{if(e.key==='Enter')done.click()}
 box.append(el('p','Separate custom tags with commas.'),input,done);input.focus()
}
function librarySearch(){
 const box=modal('Search across library'),input=el('input',''),results=el('section',''),status=el('p','')
 input.placeholder='Words in any PDF';input.value=$('#search').value.trim()
 const scope=el('select','');scope.ariaLabel='Search in';scope.id='searchScope'
 scope.add(new Option('All PDFs',''))
 for(const [id] of lists)scope.add(new Option(collectionPath(id),id,false,id===active))
 let token=0
 scope.onchange=()=>scan()
 async function scan(){
  const term=input.value.trim().toLowerCase(),id=++token
  results.replaceChildren();status.textContent=''
  if(!term)return
  let total=0,checked=0,skipped=0
  const targets=[...books.values()].filter(b=>!scope.value||[...b.lists].some(id=>includesList(id,scope.value)))
  for(const b of targets){
   if(!dialog.open||!input.isConnected||token!==id)return
   status.textContent='Searching '+(++checked)+' of '+targets.length+' · '+b.title
   let job
   const hits=[]
   try{
    const source=opened.get(b.id)?.doc||(await (job=pdf.getDocument(options(await api('pdf?id='+b.id)))).promise)
    for(let i=1;i<=source.numPages;i++){
     if(!dialog.open||!input.isConnected||token!==id)return
     const content=await (await source.getPage(i)).getTextContent()
     if(scanRuns(content,term).length)hits.push(i)
    }
   }catch{skipped++}finally{if(job)await job.destroy().catch(()=>{})}
   if(!dialog.open||!input.isConnected||token!==id)return
   const comment=[...b.marks.values()].find(m=>String(m.text||'').toLowerCase().includes(term))
   if(hits.length||comment||[b.title,...b.tags||[]].join(' ').toLowerCase().includes(term)){
    total++
    results.append(button(b.title+(hits.length?' · '+hits.length+' matching pages':comment?' · annotation':''),async()=>{
     close();await openBook(b)
     if(current!==b)return
     if(hits.length){if(findBox.hidden)commands.get('find').click();findText.value=term;runFind()}
     else if(comment)jumpToPage(comment.page)
    }))
   }
  }
  status.textContent=total+' matching PDFs'+(skipped?' · '+skipped+' unavailable':'')
 }
 input.onkeydown=e=>{if(e.key==='Enter')scan()}
 box.append(input,actions(scope,button('Search',scan)),status,results);input.focus();if(input.value)scan()
}
async function historyPanel(b){
 const box=modal('Version history'),list=el('section','')
 box.append(el('p','Restore edits and annotations on this device. Use Save to write the restored version to the linked file.'),list)
 const rows=await api('events?after=0')
 const records=rows.map(r=>JSON.parse(r.payload)).filter(e=>e.id===b.id)
 const events=records.slice(records.map(e=>e.type).lastIndexOf('discard')+1).filter(e=>['highlight','note','erase'].includes(e.type))
 if(events.some(e=>e.pdfRef||e.mark?.startsWith(pdfMarkPrefix))){
  let job
  try{
   const source=opened.get(b.id)?.doc||await (job=pdf.getDocument(options(await api('pdf?id='+b.id)))).promise
   await indexDocumentMarks(b,source)
  }finally{await job?.destroy()}
 }
 const snapshot=[...b.marks.values()]
 async function restore(i){
  if(books.get(b.id)!==b||snapshot.length!==b.marks.size||snapshot.some(m=>b.marks.get(m.mark)!==m))return toast('History changed. Reopen it to restore.')
  if(!confirm('Restore this version? Your current edits will stay in history.'))return
  const marks=new Map(b.pdfOriginal)
  for(const e of events.slice(0,i))if(e.type==='erase')marks.delete(e.mark);else marks.set(e.mark,e)
  const before=[],after=[]
  for(const mark of new Set([...marks.keys(),...b.marks.keys()])){
   const old=b.marks.get(mark),next=marks.get(mark)
   const erase={id:b.id,type:'erase',mark}
   if(next)delete next._stamp
   if(JSON.stringify(old)===JSON.stringify(next))continue
   before.push(old||erase);after.push(next||erase)
  }
  if(after.length){await commitGroup(after);recordEdit({id:b.id,batch:before,after})}
  close();toast('Version restored in Lumos')
 }
 let offset=events.length
 function more(){
  const min=Math.max(0,offset-40)
  while(offset>min){
   const i=offset--,e=events[i-1],t=e._stamp?.[0]
   const label=(t>1000000000000?new Date(t).toLocaleString():'Edit '+i)+' · '+(e.type==='erase'?'Deleted':labelFor(e))+(e.page?' · p. '+e.page:'')
   const item=button(label,()=>restore(i));item.disabled=i===events.length;list.append(item)
  }
  if(offset){const older=button('Earlier versions',()=>{older.remove();more()});list.append(older)}
  else if(events.length)list.append(button('Original · before edits',()=>restore(0)))
  else list.append(el('p','No edits yet.'))
 }
 more()
}
function settingsPanel(){
 const box=modal('Settings'),panel=el('section','')
 panel.className='settingsPage';box.append(panel)
 let group
 function section(title){
  group=el('div','');group.append(el('h3',title));panel.append(group)
 }
 function action(text,key,fn){const b=button(text,fn);b.prepend(icon(key));group.append(b)}
 function toggle(text,key,checked,fn){
  const row=el('label',text),input=el('input','');input.type='checkbox';input.checked=checked
  input.onchange=()=>fn(input.checked);row.prepend(icon(key));row.append(input);group.append(row)
 }
 section('Reading')
 toggle('Dark mode','moon',document.documentElement.classList.contains('darkUI'),()=>uiSwitches[0].click())
 toggle('Stylus pressure','pen',localStorage.pencilPressure!=='off',on=>{localStorage.pencilPressure=on?'on':'off';penUI()})
 section('Library')
 action('Search inside PDFs','find',librarySearch)
 if(hiddenBooks.size)action('Removed PDFs','folder',removedPanel)
 if(installed){
  action('Cloud & sync','cloud',()=>{close();$('#cloudSettings').click()})
  action('Choose what syncs','folder',()=>selectivePanel())
  action('Sync conflicts','conflict',conflictPanel)
  section('Updates')
  toggle('Check automatically','refresh',localStorage.checkLumos==='on',on=>{localStorage.checkLumos=on?'on':'off';if(on){close();checkRelease(false)}})
  action('Check for updates','download',()=>checkRelease(true))
 }
 section('Information')
 action('About Lumos','info',aboutLumos)
}

function selectivePanel(focus){
 if(typeof cloudPrefs==='undefined')return toast('Open the installed or web app to sync.')
 const box=modal('Choose what syncs'),prefs=syncPreference()
 const all=el('input',''),area=el('section',''),header=el('label','Entire library')
 all.type='checkbox';all.checked=!prefs&&!focus;header.append(all)
 area.className='syncChoices';area.append(header)
 const items=el('section','');items.className='syncChoices'
 const pdfs=new Set(prefs?.pdfs||[]),collections=new Set(prefs?.collections||[])
 if(focus)(lists.has(focus)?collections:pdfs).add(focus)
 function choice(id,title,set){
  const row=el('label',title),input=el('input','');input.type='checkbox';input.checked=set.has(id)
  input.onchange=()=>input.checked?set.add(id):set.delete(id)
  row.append(input);items.append(row)
 }
 items.append(el('h3','Collections and subcollections'))
 for(const [id] of lists)choice(id,collectionPath(id),collections)
 items.append(el('h3','Individual PDFs'))
 for(const b of books.values())choice(b.id,b.title,pdfs)
 items.hidden=all.checked;all.onchange=()=>items.hidden=all.checked
 const note=el('p','Applies to future transfers on this device. Existing copies stay where they are. Selected collections include their PDFs and subcollections.')
 box.append(area,note,items)
 if(cloudPrefs.deviceSync==='off')box.append(el('p','Cloud-only sign-in is active. Enable device PDFs in Account to include local files.'))
 box.append(button('Save sync choices',()=>{
  if(syncing)return toast('Wait for the current sync to finish.')
  if(all.checked)delete cloudPrefs.selection
  else cloudPrefs.selection=JSON.stringify({pdfs:[...pdfs],collections:[...collections]})
  delete cloudPrefs.lastDigest;close();toast('Saved for the next sync')
 }))
}
async function conflictPanel(){
 const box=modal('Sync conflicts'),root=el('section','')
 box.append(root)
 const key='merge:'+space+':'+cloudPrefs.deviceId
 const record=await sourceRecord(key)
 if(!record?.conflicts?.length){root.append(el('p','No unresolved conflicts for this account.'));return}
 for(const [entityKey,pair] of record.conflicts){
  const row=el('section','')
  const b=books.get(pair.local.id)
  if(!b)continue
  row.append(el('h3',b.title+' · '+(pair.local.page?'Page '+pair.local.page:'Details')))
  for(const [name,e] of [['Device',pair.local],['Cloud',pair.remote]]){
   const description=e.type==='erase'?'Deleted':e.text||e.excerpt||e.tags?.join(', ')||labelFor(e)
   row.append(el('p',name+' · '+new Date(e._stamp[0]).toLocaleString()+' · '+String(description).slice(0,180)))
  }
  async function resolve(which){
   if(syncing)return toast('Wait for sync to finish.')
   if(key!=='merge:'+space+':'+cloudPrefs.deviceId)return
   const latest=await sourceRecord(key)
   const activePair=latest?.conflicts.find(([k])=>k===entityKey)?.[1]
   if(JSON.stringify(activePair)!==JSON.stringify(pair))return conflictPanel()
   const choice={...pair[which]};delete choice._stamp
   await commit(choice)
   latest.conflicts=latest.conflicts.filter(([k])=>k!==entityKey)
   latest.stamps[entityKey]=JSON.stringify(pair.remote._stamp)
   await sourceRecord(key,latest)
   delete cloudPrefs.lastDigest
   conflictPanel()
  }
  row.append(actions(button('Keep device',()=>resolve('local')),button('Use cloud',()=>resolve('remote'))));root.append(row)
 }
}
const lumosVersion='1.13.0'
function dueUpdate(version,now=Date.now()){
 const prior=JSON.parse(localStorage.updateNotice||'null')
 if(prior?.version===version&&(prior.count>=2||now-prior.time<7*86400000))return false
 localStorage.updateNotice=JSON.stringify({version,time:now,count:prior?.version===version?2:1})
 return true
}
async function checkRelease(manual){
 if(!manual&&(current||dialog.open||document.hidden))return
 const channel=desktopUI?'windows':ipadUI?'web':'android'
 try{
  const response=await fetch('https://elmulsoad.github.io/LumosPDFWeb/versions.json',{cache:'no-store',credentials:'omit'})
  if(!response.ok)throw Error()
  const release=(await response.json())[channel]
  if(!/^\d+\.\d+\.\d+$/.test(release?.version))throw Error()
  const diff=release.version.split('.').map((n,i)=>+n-Number(lumosVersion.split('.')[i])).find(n=>n!==0)
  if(!(diff>0)){
   if(manual)modal('Updates').append(el('p','Lumos '+lumosVersion+' · Up to date'))
   return
  }
  if(!manual&&(current||dialog.open||!dueUpdate(release.version)))return
  const box=modal('Update available')
  box.append(el('p','Lumos '+release.version+' is available.'),button(ipadUI?'Refresh web app':'Get update',async()=>{
   if(ipadUI){await (await navigator.serviceWorker.ready).update();location.reload()}
   else await nativeCall('openLink','https://github.com/elmulsoad/LumosPDFWeb/releases/latest')
  }),button('Later',close))
 }catch{if(manual)modal('Updates').append(el('p','Could not check for updates. Try again online.'))}
}
if(installed&&localStorage.checkLumos==='on'){
 setTimeout(()=>checkRelease(false),7000)
 setInterval(()=>checkRelease(false),86400000)
}
let openingFiles=false
async function openPendingPdfs(){
 if(openingFiles||ipadUI||!installed||typeof nativeCall==='undefined'||loading||!document.querySelector('#library'))return
 openingFiles=true
 try{
  const ids=await nativeCall('pendingFiles',null)
  if(ids?.length&&typeof accountDialog!=='undefined'&&accountDialog.open)accountDialog.close()
  if(!ids?.length)return
  await sync()
  const batch=compressionBatch(ids)
  for(const entry of ids){
   let id=entry?.id
   if(!books.has(id)){toast('Could not open this PDF. Check file permissions.');continue}
   const b=books.get(id)
   const data=await compressImport({...entry,name:entry.name||b.title+'.pdf'},batch,()=>api('pdf?id='+id))
   if(data){
    id=await api('pdf?title='+encodeURIComponent(b.title+' - compressed'),data)
    await sync()
   }
   await openBook(books.get(id))
  }
  reportCompression(batch)
 }finally{openingFiles=false}
}


Object.assign(paths,{
 compress:'M3 9h6V3M9 9 3 3M21 15h-6v6m0-6 6 6M15 3v6h6m-6 0 6-6M9 21v-6H3m6 0-6 6',
 cloud:'M6 19a5 5 0 1 1 0-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9z',
 refresh:'M3 11a9 9 0 0 1 15-5l3 3m0-6v6h-6M21 13a9 9 0 0 1-15 5l-3-3m0 6v-6h6',
 conflict:'M12 3 2 21h20ZM12 9v5m0 3v.5',
 gear:'M10 2h4l.6 2.6 2 .9 2.4-1.3 2.8 3.4-1.7 2.2.2 2.3L22 14l-2 4-2.7-.5-1.8 1.4L15 22H9l-.5-3.1-1.8-1.4L4 18l-2-4 1.7-1.9.2-2.3L2.2 7.6 5 4.2l2.4 1.3 2-.9Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 contents:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
 picture:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
})
for(const [i,id] of ['readerSettings','librarySettings'].entries()){
 if(!androidUI&&!i)continue
 const gear=toolButton(id,'Settings',settingsPanel)
 gear.className='themeSwitch';gear.append(icon('gear'));if(i)uiSwitches[i].after(gear);else topBar.append(gear)
}
const bookButton=window.LumosAndroid||/Android/i.test(navigator.userAgent)?null:toolButton('bookView','Two-page book view',toggleSpread)
function syncBookButton(){
 if(!bookButton)return
 bookButton.setAttribute('aria-pressed',String(spread))
 bookButton.title=bookButton.ariaLabel=spread?'Exit book view':'Two-page book view'
}
if(bookButton){bookButton.append(icon('book'));bar.append(bookButton);syncBookButton()}
async function showLocation(box,b){
 const row=el('div',''),value=el('div','Checking…')
 row.className='fileLocation';row.append(el('strong','File location'),value);box.append(row)
 try{
  const source=ipadUI?await linkedSource(b.id):null
  const path=desktopUI||window.LumosAndroid?await nativeCall('location',b.id):source?.path||source?.handle?.name||localStorage.getItem('relative.'+b.id)
  value.textContent=path||(ipadUI?'Browser storage / LumosLibrary / pdf / '+b.id:'Lumos library / '+b.id)
  if(ipadUI)value.append(el('small',path?'The browser exposes only the selected name or relative path.':'This browser copy has no accessible original path.'))
  if(typeof cloudPrefs!=='undefined'&&cloudPrefs.provider&&cloudPrefs.librarySpace===space){
   const remote=JSON.parse(cloudPrefs.remoteFiles||'null')
   if(remote?.provider===cloudPrefs.provider&&remote.files.includes(b.id+'.pdf')){
    row.append(el('strong','Cloud location'),el('div',remote.path+'/'+b.id+'.pdf'))
   }
  }
 }catch{value.textContent='Location unavailable'}
}
const dock=el('aside',''),dockNav=el('nav',''),dockBody=el('section','')
let refreshDock=null
function closeDock(){
 refreshDock=null
 dockBody.hidden=true;dockBody.replaceChildren()
 for(const b of dockNav.children)b.setAttribute('aria-pressed','false')
}
if(desktopUI){
 dock.className='navigationDock';dock.append(dockNav,dockBody);desk.prepend(dock);dockBody.hidden=true
 for(const [key,title] of [['contents','Table of contents'],['bookmarks','Bookmarks'],['marks','Annotations'],['browse','Thumbnails'],['find','Find']]){
  const item=toolButton('dock-'+key,title,()=>{
   if(key==='find'){closeDock();if(activeSlot)render(anchorAt());return findBox.hidden?commands.get('find').click():closeFind()}
   if(!findBox.hidden)closeFind()
   if(!current)return
   const anchor=activeSlot&&anchorAt(),was=item.getAttribute('aria-pressed')==='true'
   closeDock()
   if(!was){
    item.setAttribute('aria-pressed','true');dockBody.hidden=false
    const head=el('header',title),list=el('div','')
    const x=button('×',()=>item.click());x.ariaLabel='Close panel';head.append(x);dockBody.append(head,list)
    if(key==='contents')outlinePanel(list)
    else if(key==='browse')browsePages(list)
    else{
     const bookmarks=key==='bookmarks'
     if(!bookmarks)indexDocumentMarks(current,doc).then(()=>{if(list.isConnected)refreshDock?.()}).catch(()=>{})
     refreshDock=()=>{
     list.replaceChildren(button(bookmarks?'＋ Bookmark page':'Manage annotations',()=>commands.get(key).click()))
     for(const m of [...current.marks.values()].sort((a,b)=>a.page-b.page)){
      if((m.kind==='bookmark')!==bookmarks)continue
      list.append(button(m.page+' · '+(m.text||labelFor(m)),()=>jumpToPage(m.page)))
     }
     if(list.children.length===1)list.append(el('p','No '+title.toLowerCase()+' yet.'))
     }
     refreshDock()
    }
   }
   if(activeSlot)render(anchor)
  })
  item.append(icon(key));dockNav.append(item)
 }
}


function previewPages(src){
 const box=modal('Print preview'),stage=el('div',''),status=el('span',''),canvas=el('canvas','')
 let n=Math.min(page,src.numPages),large=false,accepted=false
 const prev=button('‹',()=>show(n-1)),next=button('›',()=>show(n+1))
 const zoom=button('Zoom in',()=>{large=!large;stage.classList.toggle('large',large);zoom.textContent=large?'Fit page':'Zoom in'})
 const print=button('Print…',()=>{accepted=true;close()})
 prev.ariaLabel='Previous preview page';next.ariaLabel='Next preview page'
 stage.className='printStage';stage.append(canvas)
 print.className='primary';print.id='previewPrint';next.id='previewNext';status.id='previewStatus'
 box.append(stage,actions(prev,status,next,zoom,print))
 async function show(index){
  prev.disabled=next.disabled=print.disabled=true;status.textContent='Loading…'
  try{
   const p=await src.getPage(index),base=p.getViewport({scale:1})
   const v=p.getViewport({scale:1600/Math.max(base.width,base.height)})
   canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height)
   await p.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise
   n=index;status.textContent=n+' / '+src.numPages;stage.scrollTo(0,0)
   prev.disabled=n===1;next.disabled=n===src.numPages;print.disabled=false
   p.cleanup()
  }catch{status.textContent='Preview unavailable'}
 }
 show(n)
 return new Promise(resolve=>dialog.addEventListener('close',()=>resolve(accepted),{once:true}))
}

// The frame uses page fractions, just like the image in the saved document.
let picture=null
function endPicture(){
 if(!picture)return
 picture.frame.remove();picture=null
}
function editPicture(slot,m){
 endPicture();hideMenu()
 const frame=el('div',''),panel=el('div',''),crop=button('Crop',()=>{pic.cropping=true;refresh()})
 const pic=picture={frame,m,slot,rect:[...m.rect],cropping:false}
 frame.className='pictureFrame';panel.className='pictureTools'
 const done=button('Done',async()=>{
  if(!pic.cropping)return endPicture()
  const [x,y,w,h]=pic.rect,[a,b,u,v]=pic.m.rect
  try{
   done.disabled=true
   const img=new Image();img.src=m.image;await img.decode()
   if(pic!==picture)return
   const canvas=el('canvas','')
   canvas.width=Math.max(1,Math.round(img.width*w/u));canvas.height=Math.max(1,Math.round(img.height*h/v))
   canvas.getContext('2d').drawImage(img,(x-a)*img.width/u,(y-b)*img.height/v,w*img.width/u,h*img.height/v,0,0,canvas.width,canvas.height)
   const image=canvas.toDataURL(m.image.startsWith('data:image/jpeg')?'image/jpeg':'image/png',.9)
   if(image.length>1500000)throw Error()
   endPicture();await save({...pic.m,image,rect:[x,y,w,h]})
  }catch{toast('Unable to crop this image.')}finally{done.disabled=false}
 })
 const cancel=button('Cancel',endPicture),del=button('Delete',()=>{endPicture();removeSelected(m)})
 panel.append(crop,del,cancel,done);frame.append(panel)
 for(const corner of ['nw','ne','se','sw']){
  const handle=el('i','');handle.dataset.corner=corner;frame.append(handle)
 }
 function refresh(){
  const [x,y,w,h]=pic.rect
  Object.assign(frame.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'})
  frame.classList.toggle('cropping',pic.cropping)
  crop.hidden=del.hidden=pic.cropping;cancel.hidden=!pic.cropping;done.textContent=pic.cropping?'Apply crop':'Done'
  const r=slot.getBoundingClientRect(),edge=scroller.getBoundingClientRect()
  panel.style.left=Math.max(Math.max(edge.left,r.left)+5-r.left-x*r.width,Math.min(0,Math.min(r.right,edge.right)-10-panel.offsetWidth-r.left-x*r.width))+'px'
  panel.style.top=Math.max(Math.max(edge.top,r.top)+5-y*r.height-r.top,Math.min(-50,Math.min(r.bottom,edge.bottom)-52-y*r.height-r.top))+'px'
 }
 slot.append(frame);refresh()
 pic.refresh=refresh
 return pic
}
scroller.addEventListener('scroll',()=>picture?.refresh(),{passive:true})
document.addEventListener('pointerdown',e=>{
 if(picture&&!picture.frame.contains(e.target))endPicture()
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!colorDialog.open&&!dialog.open){endPicture();cancelPlacement()}})
scroller.addEventListener('pointerdown',e=>{
 if(placement||e.button!==0||!e.isPrimary||marker||writing||eraseMode||commentMode||typingMode||textTool||editor||annotationsOff)return
 const slot=e.target.closest('.sheet')
 if(!slot?.ready||e.target.closest('.pictureTools,.commentPin'))return
 const img=e.target.closest('img.placedObject')
 if(!img&&!e.target.closest('.pictureFrame'))return
 const mark=img?current.marks.get(img.dataset.mark):picture?.m
 if(!mark)return
 e.preventDefault();e.stopImmediatePropagation();getSelection().removeAllRanges()
 const pic=img?editPicture(slot,mark):picture
 const r=slot.getBoundingClientRect(),[x,y,w,h]=pic.rect,corner=e.target.dataset.corner
 const [a,b,u,v]=pic.cropping?mark.rect:[0,0,1,1]
 const node=[...slot.querySelectorAll('img.placedObject')].find(n=>n.dataset.mark===mark.mark)
 const limit=(n,lo,hi)=>Math.max(lo,Math.min(n,hi))
 const frame=pic.frame
 frame.setPointerCapture(e.pointerId)
 frame.onpointermove=t=>{
  if(t.pointerId!==e.pointerId)return
  const dx=(t.clientX-e.clientX)/r.width,dy=(t.clientY-e.clientY)/r.height
  if(!corner)pic.rect=[limit(x+dx,a,a+u-w),limit(y+dy,b,b+v-h),w,h]
  else{
   const left=corner.includes('w'),top=corner.includes('n')
   const W=limit(w+(left?-dx:dx),Math.min(w,12/r.width),left?x+w-a:a+u-x)
   const H=limit(h+(top?-dy:dy),Math.min(h,12/r.height),top?y+h-b:b+v-y)
   const factor=Math.min((W*w*r.width**2+H*h*r.height**2)/((w*r.width)**2+(h*r.height)**2),(left?x+w:1-x)/w,(top?y+h:1-y)/h)
   const nw=pic.cropping?W:w*factor,nh=pic.cropping?H:h*factor
   pic.rect=[left?x+w-nw:x,top?y+h-nh:y,nw,nh]
  }
  pic.refresh()
  if(!pic.cropping)for(const key of ['left','top','width','height'])node.style[key]=frame.style[key]
 }
 frame.onpointerup=t=>{
  if(t.pointerId!==e.pointerId)return
  frame.onpointermove=null;skipClick=true
  if(!pic.cropping&&pic.rect.some((z,i)=>Math.abs(z-pic.m.rect[i])>1e-6)){
   pic.m={...pic.m,rect:[...pic.rect]};save(pic.m)
  }
 }
 frame.onpointercancel=()=>{endPicture();drawSlot(slot)}
},true)


paths.person='M17 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0M3.5 21a8.5 6.5 0 0 1 17 0Z'
function accountIcon(button,photo){
 button.ariaLabel='Account'
 button.replaceChildren(icon('person'))
 if(!/^https:\/\/[a-z0-9-]+\.googleusercontent\.com\//i.test(photo))return
 const image=el('img','');image.alt='';image.referrerPolicy='no-referrer'
 image.onerror=()=>image.replaceWith(icon('person'))
 image.src=photo;button.replaceChildren(image)
}

function removedPanel(){
 const box=modal('Removed PDFs')
 for(const b of hiddenBooks.values())box.append(button('Restore · '+b.title,async()=>{
  await save({type:'visibility',id:b.id,hidden:false});close();toast('Restored to Library')
 }))
}
function removePanel(b,deleting){
 const box=modal(deleting?'Delete PDF?':'Remove from Library?')
 const linked=!!(space&&cloudPrefs.provider&&cloudPrefs.librarySpace===space)
 const all=linked&&(accountIds.has(b.id)||cloudPrefs.deviceSync!=='off'||JSON.parse(cloudPrefs.remoteFiles||'null')?.files?.includes(b.id+'.pdf'))
 const status=el('p','')
 box.append(el('p',b.title),el('p',deleting?
  'Delete the Lumos copy and its edits. Original files and separately saved downloads stay untouched.':
  'Hide this PDF on this device. Restore it anytime from Settings → Removed PDFs.'))
 if(deleting)box.append(el('p',all?'All devices includes the connected cloud library. Devices update when they sync.':linked?'This PDF is local to this device.':'Connect cloud sync to delete from all devices.'))
 box.append(status)
 async function perform(scope){
  if(syncing||accountBusy||loading||books.get(b.id)!==b||scope==='all'&&!all){status.textContent='Library is busy or has changed. Try again shortly.';return}
  for(const n of box.querySelectorAll('button'))n.disabled=true
  try{
   if(scope==='hide'){
    await releaseBook(b.id)
    await save({type:'visibility',id:b.id,hidden:true})
   }else await discardPdf(b.id,scope==='all'?space:'')
   if(status.isConnected)close()
   toast(scope==='hide'?'Removed from Library':scope==='all'?'Removed here. Deletion will sync across devices.':'Deleted from this device')
   if(scope==='all'&&!checkingStorage)syncCloud(cloudPrefs.provider).catch(err=>{cloudMessage=err.message;toast('Cloud deletion pending. '+err.message)})
  }catch(err){
   status.textContent=err.message
   for(const n of box.querySelectorAll('button'))n.disabled=n.classList.contains('deleteChoice')&&!all
  }
 }
 if(deleting){
  const everywhere=button('Delete from all devices',()=>perform('all'))
  everywhere.disabled=!all;everywhere.className='deleteChoice'
  box.append(button('Delete from this device only',()=>perform('device')),everywhere)
 }else box.append(button('Remove from Library',()=>perform('hide')))
 box.append(button('Cancel',close))
}
async function releaseBook(id){
 const t=opened.get(id)
 if(t){
  if(loading||!finishTyping())throw Error('Finish editing and try again.')
  if(current===t.book)library()
  await closeBook(t)
 }
 await pendingEdit
 localStorage.recentBooks=JSON.stringify(recentBooks().filter(b=>b.id!==id).map(b=>b.id))
}

// PDF references identify the same source annotation across devices and reloads.
// Keep the original PDF bytes intact. Only user edits enter the event stream.
const pdfMarkPrefix='ed1a0000'
function pdfMarkId(page,ref,stroke=0){
 const match=/^(\d+)R(\d*)$/.exec(ref)
 if(!match)return null
 return pdfMarkPrefix+[page,+match[1],+match[2],stroke].map((v,i)=>v.toString(16).padStart(i===2?4:8,'0')).join('')
}
const pdfTextStyles=Object.freeze({__proto__:null,Highlight:'Highlight',Underline:'Underline',StrikeOut:'Strike',Squiggly:'Squiggly'})
function convertPdfMarks(book,p,a){
 const page=p.pageNumber,mark=pdfMarkId(page,a.id)
 if(!mark||!a.rect||a.annotationFlags&(1|2|32|64|128|512)||a.inReplyTo)return []
 const v=p.getViewport({scale:1})
 const point=(x,y)=>{
  const [u,t]=v.convertToViewportPoint(x,y)
  return [clamp(u/v.width),clamp(t/v.height)]
 }
 const bounds=coords=>{
  const xs=[],ys=[]
  for(let i=0;i<coords.length;i+=2){
   const [x,y]=point(coords[i],coords[i+1]);xs.push(x);ys.push(y)
  }
  const x=Math.min(...xs),y=Math.min(...ys)
  return [x,y,Math.max(...xs)-x,Math.max(...ys)-y]
 }
 const text=a.contentsObj?.str||''
 const color=a.color?.length===3?'#'+Array.from(a.color,c=>c.toString(16).padStart(2,'0')).join(''):a.subtype==='Text'||a.subtype==='Highlight'?'#ffdf38':'#252525'
 const rect=bounds(a.rect)
 if(!rect.every(Number.isFinite))return []
 const m={id:book.id,page,mark,type:'highlight',pdfRef:a.id,color,rect}
 const style=pdfTextStyles[a.subtype]
 if(style){
  const parts=[],q=a.quadPoints
  if(q?.length%8===0)for(let i=0;i<q.length;i+=8){
   const r=bounds(q.slice(i,i+8))
   if(r.every(Number.isFinite)&&r[2]&&r[3])parts.push(r)
  }
  if(!parts.length)parts.push(rect)
  return [{...m,style,parts,rect:parts[0],excerpt:a.overlaidText||'',pdfNote:text}]
 }
 if(a.subtype==='Text'&&text.length<=2000){
  delete m.rect
  return [{...m,type:'note',kind:'comment',text,x:rect[0]+rect[2]/2,y:rect[1]+rect[3]/2}]
 }
 const weight=Math.max(.5,Math.min(50,(a.borderStyle?.width||1)*(v.userUnit||1)))
 if(a.subtype==='Ink'&&a.inkLists?.length){
  const strokes=[]
  for(const [i,run] of a.inkLists.entries()){
   if(!run.length||run.length%2||!run.every(Number.isFinite))return []
   const points=[]
   for(let k=0;k<run.length;k+=2)points.push(...point(run[k],run[k+1]).map(t=>Math.round(t*10000)))
   strokes.push({...m,mark:pdfMarkId(page,a.id,i),style:'Pen',weight,points,inkOpacity:a.opacity??1})
  }
  return strokes
 }
 if(['Square','Circle','Line'].includes(a.subtype)&&!a.interiorColor){
  const shape=a.subtype==='Square'?'Rectangle':a.subtype==='Circle'?'Ellipse':a.lineEndings?.[1]?.includes('Arrow')?'Arrow':'Line'
  const line=a.lineCoordinates
  if(line?.length===4){
   const [x,y]=point(line[0],line[1]),[u,t]=point(line[2],line[3])
   Object.assign(m,{rect:bounds(line),reverseX:x>u,reverseY:y>t})
  }
  return [{...m,style:shape,kind:'shape',shape,weight}]
 }
 return []
}
function indexPdfMarks(book,p,items){
 const refs=new Set()
 for(const a of items){
  const marks=convertPdfMarks(book,p,a)
  if(!marks.length)continue
  refs.add(a.id)
  for(const m of marks){
   if(!book.pdfOriginal.has(m.mark))book.pdfOriginal.set(m.mark,m)
   if(!book.pdfErased.has(m.mark)&&!book.marks.has(m.mark))book.marks.set(m.mark,book.pdfOriginal.get(m.mark))
  }
 }
 return refs
}
async function pageMarkup(book,p){
 const items=await p.getAnnotations({intent:'display'})
 const refs=indexPdfMarks(book,p,items)
 const options={}
 if(refs.size){
  // Preserve form fields, stamps, signatures and other unsupported appearances.
  if(items.every(a=>refs.has(a.id)||a.subtype==='Popup'))options.annotationMode=pdf.AnnotationMode.DISABLE
  else{
   // The render stream can be optimized differently from getOperatorList().
   // Skip only the appearance for editable marks, using the live stream.
   let hidden=false
   options.operationsFilter=(i,ops)=>{
    const op=ops.fnArray[i]
    if(op===pdf.OPS.beginAnnotation)hidden=refs.has(ops.argsArray[i][0])
    const paint=!hidden
    if(op===pdf.OPS.endAnnotation)hidden=false
    return paint
   }
  }
 }
 return {items,refs,options}
}
async function indexDocumentMarks(book,source){
 if(book.pdfIndexed)return
 const types=new Set(['HIGHLIGHT','UNDERLINE','STRIKEOUT','SQUIGGLY','TEXT','INK','SQUARE','CIRCLE','LINE'].map(k=>pdf.AnnotationType[k]))
 const items=await source.getAnnotationsByType(types,new Set())
 const pages=new Map()
 for(const a of items||[]){
  if(!pages.has(a.pageIndex))pages.set(a.pageIndex,[])
  pages.get(a.pageIndex).push(a)
 }
 for(const [i,group] of pages)indexPdfMarks(book,await source.getPage(i+1),group)
 book.pdfIndexed=true
}

// Write through to the original dictionaries. Keep author, replies, quads and
// unrelated metadata. A stale appearance would conceal the new annotation color.
// Keep new text markup editable in other readers and in reimported copies too.
function addTextMarkup(out,m,v){
 const ctx=out.doc.context,quad=[],xs=[],ys=[]
 for(const [x,y,w,h] of m.parts||[m.rect]){
  for(const [u,t] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){
   const [a,b]=v.convertToPdfPoint(u*v.width,t*v.height)
   quad.push(a,b);xs.push(a);ys.push(b)
  }
 }
 if(!quad.length)return
 const rgb=m.color.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
 const obj=ctx.obj({Type:'Annot',Subtype:m.style==='Strike'?'StrikeOut':m.style,Rect:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)],QuadPoints:quad,C:rgb,F:4,P:out.ref,CA:m.style==='Highlight'?.55:1})
 pdfMarkupAppearance(ctx,obj,m,rgb,v)
 out.node.addAnnot(ctx.register(obj))
}
function pdfMarkupAppearance(ctx,obj,m,rgb,v){
 const name=PDFLib.PDFName.of
 const values=k=>obj.lookupMaybe(name(k),PDFLib.PDFArray)?.asArray().map(n=>ctx.lookup(n).asNumber())
 const rect=values('Rect'),q=values('QuadPoints')
 if(!rect||!q?.length||q.length%8||m.style==='Squiggly')return
 const ops=['q /GS gs',rgb.join(' ')+' rg']
 for(let i=0;i<q.length;i+=8){
  const corners=[0,2,4,6].map(j=>v.convertToViewportPoint(q[i+j],q[i+j+1]))
  corners.sort((a,b)=>a[1]-b[1])
  const [tl,tr]=corners.slice(0,2).sort((a,b)=>a[0]-b[0]),[bl,br]=corners.slice(2).sort((a,b)=>a[0]-b[0])
  const high=m.style==='Highlight',under=m.style==='Underline'
  const lo=high?0:under?.825:.455,hi=high?1:under?.92:.52
  const at=(a,b,t)=>v.convertToPdfPoint(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t).map(n=>n.toFixed(4)).join(' ')
  ops.push(at(tl,bl,lo)+' m '+at(tr,br,lo)+' l '+at(tr,br,hi)+' l '+at(tl,bl,hi)+' l h f')
 }
 const alpha=obj.lookupMaybe(name('CA'),PDFLib.PDFNumber)?.asNumber()??1
 const gs={Type:'ExtGState',BM:m.style==='Highlight'?'Multiply':'Normal',ca:alpha}
 const stream=ctx.flateStream(ops.join('\n')+'\nQ',{Type:'XObject',Subtype:'Form',BBox:rect,Resources:{ExtGState:{GS:gs}}})
 obj.set(name('AP'),ctx.obj({N:ctx.register(stream)}))
}
async function writePdfMarks(out,source,book){
 const {PDFName,PDFDict,PDFRef,PDFHexString,PDFArray}=PDFLib,name=PDFName.of,ctx=out.context
 const dirty=new Set()
 for(const m of book.marks.values())if(m.pdfRef&&m!==book.pdfOriginal.get(m.mark))dirty.add(m.page)
 for(const id of book.pdfErased)dirty.add(parseInt(id.slice(8,16),16))
 for(const n of dirty){
  if(!Number.isInteger(n)||n<1||n>source.numPages)continue
  const p=await source.getPage(n),v=p.getViewport({scale:1})
  const annots=out.getPage(n-1).node.Annots()
  if(!annots)continue
  const removed=new Set(),extra=[]
  const point=(x,y)=>v.convertToPdfPoint(x*v.width,y*v.height)
  for(let i=annots.size()-1;i>=0;i--){
   const ref=annots.get(i)
   if(!(ref instanceof PDFRef))continue
   const key=ref.objectNumber+'R'+(ref.generationNumber||'')
   const id=pdfMarkId(n,key),obj=ctx.lookup(ref)
   if(!(obj instanceof PDFDict))continue
   const subtype=obj.get(name('Subtype'))?.decodeText?.()
   const runs=subtype==='Ink'?obj.lookupMaybe(name('InkList'),PDFArray):null
   const ids=Array.from({length:runs?.size()||1},(_,j)=>pdfMarkId(n,key,j))
   if(!ids.some(k=>book.pdfErased.has(k)||book.marks.has(k)&&book.marks.get(k)!==book.pdfOriginal.get(k)))continue
   if(!book.pdfOriginal.has(id))indexPdfMarks(book,p,await p.getAnnotations())
   if(!book.pdfOriginal.has(id))throw Error('Could not match the original annotation on page '+n+'.')
   const live=ids.map(k=>book.marks.get(k)).filter(Boolean)
   if(!live.length){
    removed.add(ref);annots.remove(i);continue
   }
   const template=runs?obj.clone():null
   for(const [j,m] of live.entries()){
    const original=book.pdfOriginal.get(m.mark)
    if(!original||m.pdfRef!==key)throw Error('Annotation reference changed. Reopen this PDF.')
    const target=j?template.clone():obj
    const set=(k,value)=>target.set(name(k),ctx.obj(value))
    if(j){target.delete(name('Popup'));target.delete(name('NM'));extra.push(ctx.register(target))}
    const rgb=m.color.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
    const repaint=m.color!==original.color||m.style!==original.style||!!runs
    if(repaint){
     set('C',rgb);target.delete(name('AP'))
     if(pdfTextStyles[subtype]){
      set('Subtype',m.style==='Strike'?'StrikeOut':m.style)
      pdfMarkupAppearance(ctx,target,m,rgb,v)
     }
    }
    if(m.kind==='comment'){
     if(m.x!==original.x||m.y!==original.y){
      const [x,y]=point(m.x,m.y),d=9/(v.userUnit||1)
      set('Rect',[x-d,y-d,x+d,y+d])
     }
     if(m.text!==original.text){target.delete(name('RC'));set('Contents',PDFHexString.fromText(m.text))}
    }else if(pdfTextStyles[subtype]&&m.pdfNote!==original.pdfNote){target.delete(name('RC'));set('Contents',PDFHexString.fromText(m.pdfNote||''))}
    if(runs){
     const pts=[],pad=m.weight/(v.userUnit||1)
     let l=Infinity,b=Infinity,r=-Infinity,t=-Infinity
     for(let k=0;k<m.points.length;k+=2){
      const [x,y]=point(m.points[k]/10000,m.points[k+1]/10000)
      pts.push(x,y);l=Math.min(l,x);b=Math.min(b,y);r=Math.max(r,x);t=Math.max(t,y)
     }
     set('InkList',[pts]);set('Rect',[l-pad,b-pad,r+pad,t+pad])
    }
   }
  }
  for(let i=annots.size()-1;i>=0;i--){
   const obj=ctx.lookup(annots.get(i))
   if(obj instanceof PDFDict&&removed.has(obj.get(name('Parent'))))annots.remove(i)
  }
  for(const ref of extra)annots.push(ref)
 }
}
function editPdfMarkup(m){
 hideMenu()
 const box=modal('Edit annotation'),field=el('textarea',''),style=el('select','')
 field.placeholder='Add a comment';field.ariaLabel='Annotation comment';field.value=m.pdfNote||''
 style.ariaLabel='Markup style'
 for(const [value,label] of [['Highlight','Highlight'],['Underline','Underline'],['Strike','Strikethrough'],['Squiggly','Wavy underline']])style.add(new Option(label,value,false,value===m.style))
 box.append(style,field,button('Apply',async()=>{
  if(current?.marks.get(m.mark)!==m)return toast('This annotation changed. Select it again.')
  if(style.value!==m.style||field.value!==m.pdfNote)await save({...m,style:style.value,pdfNote:field.value})
  close()
 }))
}

const compressionThreshold=25*1024*1024
function fileSize(bytes){
 return bytes>=1048576?(bytes/1048576).toFixed(2)+' MB':Math.ceil(bytes/1024)+' KB'
}
function compressionMode(){
 const mode=el('select','');mode.ariaLabel='Compression'
 mode.add(new Option('Lossless · keep image quality','lossless'))
 mode.add(new Option('Smaller file · reduce photo quality','photos'))
 return mode
}
async function compressPDF(input,mode){
 const bytes=input instanceof Uint8Array?input:new Uint8Array(input)
 const url=new URL('./vendor/wasm/compress.js',import.meta.url)
 let worker,result,timeout
 try{
  worker=new Worker(url,{type:'module'})
  result=await new Promise((resolve,reject)=>{
   timeout=setTimeout(()=>reject(Error('Worker did not initialize')),12000)
   worker.onmessage=e=>{
    clearTimeout(timeout)
    if(e.data.ready)worker.postMessage({bytes,photos:mode==='photos'})
    else resolve(e.data)
   }
   worker.onerror=e=>{e.preventDefault();reject(Error('Could not start worker'))}
   worker.onmessageerror=()=>reject(Error('Worker unavailable'))
  })
 }catch{
  const {compressData}=await import(url.href)
  result={bytes:compressData(bytes,mode==='photos')}
 }finally{clearTimeout(timeout);worker?.terminate()}
 if(result.error)throw Error(result.error)
 if(!result.bytes)return null
 const check=pdf.getDocument(options(result.bytes.slice()))
 try{await check.promise}finally{await check.destroy()}
 return result.bytes
}
function askCompression(file,batch){
 if(file.size<=compressionThreshold)return Promise.resolve(null)
 batch.remaining--
 if(batch.choice!==undefined)return Promise.resolve(batch.choice)
 const box=modal('Compress PDF?'),mode=compressionMode(),all=el('input','')
 all.type='checkbox';all.id='compressAll'
 const details=el('p',file.name+' · '+fileSize(file.size))
 box.append(details,el('p','Would you like to compress this PDF for Lumos? The original file will stay unchanged.'),mode)
 if(batch.remaining>0){
  const label=el('label','Do this for all large PDFs in this batch');label.className='batchChoice'
  label.prepend(all);box.append(label)
 }
 return new Promise(resolve=>{
  let choice=null
  const keep=button('Keep original',()=>{choice=null;if(all.checked)batch.choice=null;close()})
  const apply=button('Compress',()=>{choice=mode.value;if(all.checked)batch.choice=choice;close()})
  apply.className='primary'
  box.append(actions(keep,apply))
  dialog.addEventListener('close',()=>resolve(choice),{once:true})
 })
}
function compressionBatch(files){
 return {remaining:files.filter(f=>f?.size>compressionThreshold).length,compressed:0,unchanged:0}
}
async function compressImport(file,batch,read){
 const mode=await askCompression(file,batch)
 if(!mode)return null
 toast('Compressing '+file.name+'…')
 try{
  const data=await compressPDF(await read(),mode)
  if(data){batch.compressed++;return data}
  batch.unchanged++
 }catch(e){batch.unchanged++;batch.failure=e.message}
 return null
}
function reportCompression(batch){
 if(!batch.compressed&&!batch.unchanged)return
 const summary=[]
 if(batch.compressed)summary.push(batch.compressed+' compressed')
 if(batch.unchanged)summary.push(batch.unchanged+' kept at original size')
 toast(summary.join(' · ')+(batch.failure?' · '+batch.failure:''))
}
function compressionPanel(){
 const book=current,box=modal('Compress PDF'),mode=compressionMode()
 const note=el('p','Create a smaller copy with your current annotations. The original PDF stays unchanged.')
 const result=el('p',''),controls=actions(),start=button('Compress',async()=>{
  if(book!==current||exporting)return
  mode.disabled=start.disabled=true
  result.textContent='Compressing…';controls.replaceChildren()
  try{
   const input=await exportMarked(false,false,false,true)
   if(!input)throw Error('Unable to prepare this PDF.')
   const output=await compressPDF(input,mode.value)
   if(!result.isConnected||!dialog.open)return
   if(!output){result.textContent='This setting did not reduce the file size. No copy was created.';return}
   result.textContent=fileSize(input.byteLength)+' → '+fileSize(output.length)+' · '+Math.round(100*(1-output.length/input.byteLength))+'% smaller'
   const title=book.title+' - compressed'
   const add=button('Add to library',async()=>{
    add.disabled=true
    try{
     const id=await api('pdf?title='+encodeURIComponent(title),output)
     for(const list of book.lists)await save({type:'member',id,list,on:true})
     await sync();close();toast('Compressed PDF added to your library.')
    }catch(e){result.textContent=e.message;add.disabled=false}
   })
   const copy=button('Save As…',async()=>{
    try{
     if(ipadUI&&!window.showSaveFilePicker)return window.lumos.exportFile({bytes:output,title,asCopy:true})
     const ok=installed&&!ipadUI?await nativeCall('save',{bytes:output,title,id:book.id,asCopy:true}):await browserSave({...book,title},output,true)
     if(ok||!installed&&!window.showSaveFilePicker){close();toast('Compressed copy saved.')}
    }catch(e){if(e.name!=='AbortError')result.textContent=e.message}
   })
   controls.append(add,copy)
  }catch(e){result.textContent=e.message}
  finally{mode.disabled=start.disabled=false}
 })
 start.className='primary';mode.onchange=()=>{controls.replaceChildren();result.textContent=''}
 box.append(note,mode,start,result,controls)
}

const mobile=window.LumosAndroid
const nativeApp=!!(mobile||window.lumos)
async function nativeCall(op,arg){
 if(!mobile)return window.lumos.call(op,arg)
 if(op==='identity'){
 return new Promise((resolve,reject)=>{
 window.identityResult=message=>message?reject(Error(message)):resolve(true)
 mobile.identify(arg.action,arg.value||'')
 })
 }
 if(op==='auth'){
 return new Promise((resolve,reject)=>{
 window.authResult=(token,error)=>error?reject(Error(error)):resolve(token)
 mobile.authorize(arg.provider,arg.mode)
 })
 }
 if(op==='put'||op==='save'||op==='share'||op==='print'){
 mobile.begin()
 for(let i=0;i<arg.bytes.length;i+=49152){
 const chunk=arg.bytes.subarray(i,i+49152)
 mobile.write(btoa(String.fromCharCode(...chunk)))
 }
 if(op==='print'){mobile.printPdf(arg.title,arg.pages);return true}
 if(op==='share'){mobile.sharePdf(arg.title);return true}
 if(op==='save'){
 return new Promise((resolve,reject)=>{
 window.finishPdfSave=(ok,message)=>message==='library'?resolve('library'):message?reject(Error(message)):resolve(ok)
 mobile.savePdf(arg.title,arg.id||'',!!arg.asCopy||!arg.id)
 })
 }
 arg=arg.owner?{title:arg.title,owner:arg.owner}:arg.title
 }
 if(op==='pdf'){
 const response=await fetch('/documents/'+arg)
 if(!response.ok)throw Error('Missing PDF')
 return new Uint8Array(await response.arrayBuffer())
 }
 const result=JSON.parse(mobile.call(op,JSON.stringify(arg)))
 if(result.error)throw Error(result.error)
 return result.value
}
let fileQueue=Promise.resolve()
let lastStamp=0
async function localApi(path,body){
 const url=new URL(path,'https://local/')
 if(url.pathname==='/events')return visibleRows(await nativeCall('events',Number(url.searchParams.get('after'))))
 if(url.pathname==='/event'){
 const data=JSON.parse(body)
 return nativeCall('add',(Array.isArray(data)?data:[data]).map(e=>({...e,_owner:ownerFor(e),_stamp:[lastStamp=Math.max(Date.now(),lastStamp+1),cloudPrefs.deviceId||=crypto.randomUUID()]})))
 }
 if(url.pathname==='/pdf'){
 if(body===undefined)return (await nativeCall('pdf',url.searchParams.get('id'))).buffer
 const bytes=new Uint8Array(body instanceof Blob?await body.arrayBuffer():body)
 const title=url.searchParams.get('title').slice(0,200)
 const job=fileQueue.then(()=>body instanceof File&&!mobile?window.lumos.put(bytes,title,body):nativeCall('put',{bytes,title,owner:url.searchParams.get('owner')||''}))
 fileQueue=job.catch(()=>{})
 return job
 }
 throw Error('Unknown library request')
}
if(nativeApp){
 $('#logout').hidden=true
 const cloud=button('Cloud & sync',()=>cloudPanel())
 cloud.id='cloudSettings'
 $('.intro').append(cloud)

}

let spaceEpoch=0,space='',profileSpace=''
const deviceIds=new Set(),accountIds=new Set(),legacyDownloads=new Set()
function ownerFor(e){
 if(deviceIds.has(e.id))return e.type==='member'&&accountIds.has(e.list)?space:''
 return accountIds.has(e.id)?(space||profileSpace):''
}
function visibleRows(rows,cloudOnly=false){
 const output=[]
 for(const row of rows){
  const e=JSON.parse(row.payload)
  const scope=e._owner??(legacyDownloads.has(e.id)?localStorage.legacySpace:'')
  if(cloudOnly&&!scope)continue
  if(scope&&scope!==space&&scope!==profileSpace)continue
  if(e.type==='book'||e.type==='list'){
   if(scope)accountIds.add(e.id)
   else deviceIds.add(e.id)
  }
  delete e._owner
  output.push({seq:row.seq,payload:JSON.stringify(e)})
 }
 // Advance polling past hidden rows without returning their content.
 if(rows.length&&output.at(-1)?.seq!==rows.at(-1).seq)output.push({seq:rows.at(-1).seq,payload:'{"type":"skip"}'})
 return output
}
async function initSpaces(key=''){
 profileSpace=key?'profile:'+key:''
 if(!ipadUI&&key)await nativeCall('legacyProfile',null)
 if(!localStorage.legacyInventory){
  const ids=[]
  if(ipadUI){
   try{
    const folder=await (await navigator.storage.getDirectory()).getDirectoryHandle('LumosPDF')
    for await(const name of folder.keys())if(/^[a-f0-9]{64}\.pdf$/.test(name))ids.push(name.slice(0,-4))
   }catch{}
   try{
    const cache=await caches.open('LumosPDF')
    for(const req of await cache.keys()){const id=req.url.split('/').pop().slice(0,-4);if(/^[a-f0-9]{64}$/.test(id))ids.push(id)}
   }catch{}
  }else if(localStorage.provider){
   const files=new Set(await nativeCall('deviceSources',null))
   for(const row of await nativeCall('events',0)){
    const e=JSON.parse(row.payload)
    if(e.type==='book'&&!('_owner' in e)&&!files.has(e.id))ids.push(e.id)
   }
  }
  localStorage.legacySpace=localStorage.driveUser?'google:'+localStorage.driveUser:'legacy'
  localStorage.legacyInventory=JSON.stringify(ids)
 }
 for(const id of JSON.parse(localStorage.legacyInventory))legacyDownloads.add(id)
 space=cloudPrefs.provider?(cloudPrefs.librarySpace||(cloudPrefs.driveUser?'google:'+cloudPrefs.driveUser:profileSpace||'legacy')):''
}
async function useSpace(next){
 if(space===next)return
 if(current)library()
 await pendingEdit;await fileQueue
 const keep=new Set(deviceIds)
 for(const tab of [...opened.values()])if(!keep.has(tab.book.id))await closeBook(tab)
 resetProfileUI();spaceEpoch++;space=next;seq=0;active=''
 deviceIds.clear();accountIds.clear()
 books.clear();hiddenBooks.clear();lists.clear();folderColors.clear();parents.clear();undoStack.length=redoStack.length=0
 $('#search').value=''
 await sync()
 for(const tab of opened.values()){
  const book=books.get(tab.book.id)
  if(book){tab.book=book;tab.page=book.page}
 }
 draw();drawTabs()
}

let cloudPrefs=localStorage
const providers={google:'Google Drive',microsoft:'OneDrive'}
let syncing=false,cloudMessage=''
function cloudPanel(){
 const box=modal('Cloud & sync'),p=cloudPrefs.provider
 const run=fn=>async()=>{
 if(syncing||accountBusy||checkingStorage)return
 try{await fn()}catch(e){cloudMessage=e.message}
 if(dialog.open&&$('#heading').textContent==='Cloud & sync')cloudPanel()
 }
 box.append(el('p',p?'Connected to '+providers[p]:'Your library stays on this device. Choose one account to sync all PDFs, notes, collections and reading progress.'))
 if(p==='google')storagePanel(box)
 if(!p){
 for(const [provider,name] of Object.entries(providers)){
 box.append(button('Connect '+name,run(async()=>{
 if(!confirm('Sync '+(syncPreference()?'the selected PDFs and collections':'your entire Lumos library')+' with '+name+'? This uploads PDFs and annotations to the account you choose and downloads matching cloud documents.'))return
 close()
 try{await syncCloud(provider,true)}
 catch(e){toast(e.message);throw e}
 })))
 }
 if(!mobile&&!seq)box.append(button('Import previous Windows library',run(async()=>{if(await nativeCall('import',null))await sync()})))
 }else{
 box.append(button('Sync now',run(async()=>{close();try{await syncCloud(p)}catch(e){toast(e.message);throw e}})),button(cloudPrefs.autoSync==='off'?'Enable automatic sync':'Pause automatic sync',run(()=>{cloudPrefs.autoSync=cloudPrefs.autoSync==='off'?'on':'off'})),button('Disconnect',run(async()=>{
 await nativeCall('auth',{provider:p,mode:'disconnect'})
 clearGoogleStorage();delete cloudPrefs.remoteFiles;delete cloudPrefs.provider;delete cloudPrefs.synced;delete cloudPrefs.librarySpace;await useSpace('');cloudMessage='Disconnected. Local and cloud copies were kept.'
 })))
 }
 box.append(button('Choose what syncs',()=>selectivePanel()),button('Sync conflicts',()=>conflictPanel()))
 box.append(el('p',syncing?'Syncing…':cloudMessage||cloudPrefs.synced||''))
}
function automaticSync(){
 if(!accountBusy&&cloudPrefs.provider&&cloudPrefs.autoSync!=='off'&&!syncing&&navigator.onLine)
 syncCloud(cloudPrefs.provider).catch(e=>{cloudMessage=e.message})
}
async function cloudFolder(provider,token){
 const google=provider==='google',drive='https://www.googleapis.com/drive/v3/files',graph='https://graph.microsoft.com/v1.0/me/drive'
 async function request(url,method='GET',body,type){
 if(!url.startsWith(drive)&&!url.startsWith('https://www.googleapis.com/upload/drive/v3/files')&&!url.startsWith(graph+'/'))throw Error('Unexpected cloud endpoint')
 const headers={Authorization:'Bearer '+token}
 if(type)headers['Content-Type']=type
 const r=await fetch(url,{method,headers,body})
 if(google&&(r.status===403||r.status===507)){
  const body=await r.json().catch(()=>null)
  if(r.status===507||body?.error?.errors?.some(e=>e.reason==='storageQuotaExceeded')){
   warnStorageFull()
   throw Error('Google storage is full. Your edits are still in Lumos. Free up space, then sync again.')
  }
 }
 if(!r.ok)throw Error('Cloud request failed ('+r.status+'). Check access and available storage.')
 return r
 }
 async function list(q){
 const items=[]
 let url=google?drive+'?'+new URLSearchParams({q:q+' and trashed=false',fields:'nextPageToken,files(id,name)',pageSize:1000}):graph+'/special/approot/children'
 const base=url
 do{
 const data=await (await request(url)).json()
 items.push(...(google?data.files:data.value))
 url=google?(data.nextPageToken?base+'&pageToken='+encodeURIComponent(data.nextPageToken):null):data['@odata.nextLink']
 }while(url)
 return items
 }
 let folder,folderPath='Google Drive / My Drive / Lumos'
 if(google){
 const existing=await list("name='Lumos' and mimeType='application/vnd.google-apps.folder'")
 folder=existing[0]?.id
 if(!folder)folder=(await (await request(drive,'POST',JSON.stringify({name:'Lumos',mimeType:'application/vnd.google-apps.folder'}),'application/json')).json()).id
 }else{
  const root=await (await request(graph+'/special/approot')).json()
  folder=root.id
  folderPath='OneDrive'+(root.parentReference?.path?.split(':').pop()||'')+'/'+(root.name||'App folder')
 }
 const files=new Map((await list("'"+folder+"' in parents")).map(f=>[f.name,f.id]))
 return {folderId:folder,folderPath,files,async trash(name){
 if(!/^[a-f0-9]{64}\.pdf$/.test(name)||!files.get(name))return
 const id=encodeURIComponent(files.get(name))
 if(google)await request(drive+'/'+id,'PATCH',JSON.stringify({trashed:true}),'application/json')
 else await request(graph+'/items/'+id,'DELETE')
 files.delete(name)
 },async get(name){
 const id=encodeURIComponent(files.get(name))
 if(google)return request(drive+'/'+id+'?alt=media')
 const item=await (await request(graph+'/items/'+id+'?$select=id,@microsoft.graph.downloadUrl')).json()
 const url=item['@microsoft.graph.downloadUrl']
 if(!url?.startsWith('https://'))throw Error('OneDrive file unavailable')
 const response=await fetch(url,{credentials:'omit'})
 if(!response.ok)throw Error('OneDrive download failed')
 return response
 },async put(name,data,type){
 const id=files.get(name)
 if(!google)return request(graph+'/items/'+encodeURIComponent(folder)+':/'+encodeURIComponent(name)+':/content','PUT',data,type)
 const upload='https://www.googleapis.com/upload/drive/v3/files'
 if(id)return request(upload+'/'+encodeURIComponent(id)+'?uploadType=media','PATCH',data,type)
 const boundary=crypto.randomUUID()
 const part='--'+boundary+'\r\nContent-Type: '
 const body=new Blob([part+'application/json\r\n\r\n'+JSON.stringify({name,parents:[folder]})+'\r\n'+part+type+'\r\n\r\n',data,'\r\n--'+boundary+'--\r\n'])
 return request(upload+'?uploadType=multipart','POST',body,'multipart/related; boundary='+boundary)
 }}
}
function entity(e){return e.id+'/'+(e.mark?'mark/'+e.mark:e.type==='member'?'member/'+e.list:e.type)}
function newer(a,b){return !b||a._stamp[0]>b._stamp[0]||a._stamp[0]===b._stamp[0]&&a._stamp[1]>b._stamp[1]}
function syncProgress(message){
 if(typeof document==='undefined')return
 document.documentElement.classList.toggle('syncBusy',!!message)
 const b=$('#cloudSettings')
 b.classList.toggle('busy',!!message);b.textContent=message||'Cloud & sync'
}
function syncPreference(){
 try{return JSON.parse(cloudPrefs.selection||'null')}catch{return null}
}
function allowedEntries(all,pref){
 if(!pref)return ()=>true
 const ids=new Set(pref.pdfs),groups=new Set(pref.collections)
 const descendants=new Map()
 for(const e of all.values())if(e.type==='list'){
  if(!descendants.has(e.parent))descendants.set(e.parent,[])
  descendants.get(e.parent).push(e.id)
 }
 for(const g of groups)for(const child of descendants.get(g)||[])groups.add(child)
 for(const e of all.values())if(e.type==='member'&&e.on&&groups.has(e.list))ids.add(e.id)
 return e=>e.type==='list'?groups.has(e.id):ids.has(e.id)&&(e.type!=='member'||groups.has(e.list))
}
// Retire only the managed library copy. Never unlink an external source path.
async function discardPdf(id,target,remoteStamp){
 if(!/^[a-f0-9]{64}$/.test(id))throw Error('Invalid PDF')
 if(typeof releaseBook==='function')await releaseBook(id)
 const owners=new Set()
 for(const row of await nativeCall('events',0)){
  const e=JSON.parse(row.payload)
  if(e.id!==id)continue
  const owner=e._owner??(legacyDownloads.has(id)?localStorage.legacySpace:'')
  if(e.type==='book')owners.add(owner)
  if(e.type==='discard')owners.delete(owner)
 }
 const visible=[...owners].filter(v=>!v||v===space||v===profileSpace)
 const stamp=remoteStamp||[lastStamp=Math.max(Date.now(),lastStamp+1),cloudPrefs.deviceId||=crypto.randomUUID()]
 const changes=visible.map(owner=>({type:'discard',id,_owner:owner,target,_stamp:stamp,requested:!!target&&!remoteStamp}))
 if(target&&!visible.includes(target))changes.push({type:'discard',id,_owner:target,target,_stamp:stamp,requested:!remoteStamp})
 if(!changes.length)return
 await nativeCall('add',changes)
 if(visible.length===owners.size){
  await nativeCall('purge',id)
  if(typeof browserSources!=='undefined'){
   browserSources.delete(id);await sourceRecord(id,null).catch(()=>{})
   localStorage.removeItem('relative.'+id)
  }
 }
 await sync()
}
async function reconcile(folder){
 const device=cloudPrefs.deviceId||=crypto.randomUUID(),name='library-'+device+'.json'
 const evicted=new Set(),requested=new Set()
 async function local(){
 evicted.clear();requested.clear()
 const latest=new Map()
 for(const row of visibleRows(await nativeCall('events',0),cloudPrefs.deviceSync==='off')){
 const e=JSON.parse(row.payload)
 if(e.type==='skip'||e.type==='visibility')continue
 const key=e.id+'/book'
 if(e.type==='discard'){
  if(e.target&&e.target===space){
   for(const [k,record] of latest)if(record.id===e.id)latest.delete(k)
   latest.set(key,{type:'book',title:'',id:e.id,deleted:true,_stamp:e._stamp})
   if(e.requested)requested.add(e.id)
  }else evicted.add(e.id)
  continue
 }
 if(e.type==='book'){
  const prior=latest.get(key)
  if(prior?.deleted&&!e._stamp)e._stamp=[prior._stamp[0]+1,device]
  else if(prior?._stamp?.[0]>1e12&&!e._stamp)e._stamp=prior._stamp
  evicted.delete(e.id);requested.delete(e.id)
 }
 e._stamp??=[row.seq,device]
 latest.set(entity(e),e)
 }
 return latest
 }
 const snapshot=await local(),known=new Map(snapshot),remote=new Map()
 const pref=syncPreference(),syncKey='merge:'+space+':'+device
 const state=typeof sourceRecord==='function'?await sourceRecord(syncKey).catch(()=>null):null
 const previous=state?.stamps||{}
 const conflicts=new Map(state?.conflicts||[])
 let snapshots=0
 syncProgress('Comparing…')
 for(const file of folder.files.keys()){
 if(!/^library-[a-f0-9-]{36}\.json$/.test(file)||file===name)continue
 const entries=await (await folder.get(file)).json()
 if(!Array.isArray(entries))throw Error('Unrecognized sync data')
 // Older readers ignore extension fields on book rows.
 for(const book of entries.slice())if(book?.type==='book'&&book.lumosDetails){
  const detail=book.lumosDetails;delete book.lumosDetails
  if(detail.id===book.id&&detail.type==='meta'&&Array.isArray(detail.tags)&&detail.tags.every(t=>typeof t==='string'))entries.push(detail)
 }
 for(const e of entries){
 if(e){delete e._owner;delete e.requested}
 if(!e||!['book','meta','list','note','highlight','page','erase','member'].includes(e.type)||!/^([a-f0-9]{64}|[a-f0-9-]{36})$/.test(e.id)||!Number.isSafeInteger(e._stamp?.[0])||typeof e._stamp[1]!=='string')throw Error('Invalid sync record')
 if('deleted' in e&&(e.type!=='book'||e.deleted!==true||e.title!==''||e._stamp[0]<1e12))throw Error('Invalid deletion in sync data')
 if(e.type==='meta'&&(!Array.isArray(e.tags)||!e.tags.every(t=>typeof t==='string')))throw Error('Invalid PDF details')
 if(e.type==='book'&&(!/^[a-f0-9]{64}$/.test(e.id)||typeof e.title!=='string'))throw Error('Invalid document in sync data')
 if(['note','highlight','erase'].includes(e.type)&&!/^([a-f0-9-]{36}|[a-f0-9]{64})$/.test(e.mark))throw Error('Invalid annotation in sync data')
 if(e.type==='highlight'&&(!Array.isArray(e.rect)||e.rect.length!==4||!e.rect.every(Number.isFinite)))throw Error('Invalid annotation bounds')
 const key=entity(e)
 if(newer(e,remote.get(key)))remote.set(key,e)
 if(newer(e,known.get(key)))known.set(key,e)
 }
 }
 const selected=allowedEntries(known,pref),deleted=new Set()
 for(const [key,e] of known){
  if(e.type!=='book'||e.deleted!==true)continue
  deleted.add(e.id)
  const own=snapshot.get(key)
  if(own&&!own.deleted&&space&&(selected(own)||accountIds.has(e.id)))await discardPdf(e.id,space,e._stamp)
 }
 const allowed=e=>deleted.has(e.id)?e.type==='book'&&e.deleted===true:
  selected(e)&&(!evicted.has(e.id)||folder.files.has(e.id+'.pdf'))
 for(const [key,pair] of conflicts)if(deleted.has(pair.local.id))conflicts.delete(key)
 for(const [k,e] of known)if(!allowed(e))known.delete(k)
 for(const [key,e] of remote){
  const own=snapshot.get(key)
  if(!own||!allowed(e)||!['note','erase','highlight','meta'].includes(e.type))continue
  const base=previous[key],localStamp=JSON.stringify(own._stamp),remoteStamp=JSON.stringify(e._stamp)
  if(base&&localStamp!==base&&remoteStamp!==base&&remoteStamp!==localStamp&&own._stamp[1]===device&&e._stamp[1]!==device&&e._stamp[0]>=JSON.parse(base)[0]){
   conflicts.set(key,{local:own,remote:e})
  }
  if(conflicts.has(key))known.set(key,own)
 }
 const total=[...known.values()].filter(e=>e.type==='book').length
 const cached=typeof ipadUI!=='undefined'&&ipadUI?new Set(await nativeCall('pdfKeys')):null
 for(const [key,e] of known){
 if(e.type!=='book'||e.deleted||evicted.has(e.id))continue
 syncProgress('Syncing '+(++snapshots)+' / '+total)
 const file=e.id+'.pdf'
 const missing=cached&&snapshot.has(key)&&!cached.has(e.id)
 if(!snapshot.has(key)||snapshot.get(key).deleted||missing){
 if(!folder.files.has(file))throw Error('PDF missing from the cloud folder: '+e.title)
 const bytes=new Uint8Array(await (await folder.get(file)).arrayBuffer())
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
 if(hash!==e.id)throw Error('Cloud PDF checksum failed')
 if(missing)await window.lumos.put(bytes,e.title,true)
 else await localApi('pdf?title='+encodeURIComponent(e.title)+'&owner='+encodeURIComponent(space),bytes)
 if(e._stamp[0]>1e12)await nativeCall('add',[{...e,_owner:space}])
 if(typeof mirrorDownload==='function')await mirrorDownload(e,bytes)
 }else if(!folder.files.has(file)){await folder.put(file,await nativeCall('pdf',e.id),'application/pdf');if(!folder.files.has(file))folder.files.set(file,null)}
 }
 const currentLocal=await local(),changes=[]
 for(const [key,e] of known){
 if(e.type==='book'||!newer(e,currentLocal.get(key)))continue
 if(e.type!=='list'&&!currentLocal.has(e.id+'/book'))throw Error('Missing book in cloud library')
 changes.push(e);currentLocal.set(key,e)
 }
 if(changes.length)await nativeCall('add',changes.map(e=>({...e,_owner:space})))
 if(changes.length||currentLocal.size!==snapshot.size)await sync()
 const outbound=[...currentLocal.values()].filter(allowed)
 const stamps={...previous}
 for(const e of outbound)if(!conflicts.has(entity(e))&&['highlight','note','erase','meta'].includes(e.type))stamps[entity(e)]=JSON.stringify(e._stamp)
 if(typeof sourceRecord==='function'){
  await sourceRecord(syncKey,{stamps:previous,conflicts:[...conflicts]})
  if(conflicts.size)toast('Conflicting changes · review in Settings')
 }
 syncProgress('Finishing…')
 const details=new Map(outbound.filter(e=>e.type==='meta'&&!conflicts.has(entity(e))).map(e=>[e.id,e]))
 const body=JSON.stringify(outbound.filter(e=>e.type!=='meta'&&!conflicts.has(entity(e))).map(e=>e.type==='book'&&details.has(e.id)?{...e,lumosDetails:details.get(e.id)}:e))
 const digest=String(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body))))
 if(!folder.files.has(name)||digest!==cloudPrefs.lastDigest){
 await folder.put(name,body,'application/json')
 cloudPrefs.lastDigest=digest
 }
 // Publish the deletion first so an interrupted sync cannot resurrect the PDF.
 for(const id of requested)if(deleted.has(id)&&folder.files.has(id+'.pdf'))await folder.trash(id+'.pdf')
 if(typeof sourceRecord==='function')await sourceRecord(syncKey,{stamps,conflicts:[...conflicts]})
}
async function syncCloud(provider,connect=false,onAuthorized){
 if(syncing||checkingStorage)return
 syncing=true
 syncProgress('Syncing…')
 try{
 const token=await nativeCall('auth',{provider,mode:connect?'connect':'refresh'})
 onAuthorized?.()
 if(connect)clearGoogleStorage()
 cloudPrefs.provider=provider
 if(provider==='google'&&(connect||!storedQuota()||Date.now()-storedQuota().at>300000))checkGoogleStorage(token)
 if(connect)delete cloudPrefs.lastDigest
 const folder=await cloudFolder(provider,token)
 const owner=ipadUI?'google:'+cloudPrefs.driveUser:provider+':'+folder.folderId
 if(!ipadUI&&!profileSpace&&localStorage.legacySpace==='legacy'&&space==='legacy')localStorage.legacySpace=owner
 if(cloudPrefs.librarySpace!==owner)delete cloudPrefs.lastDigest
 cloudPrefs.librarySpace=owner
 await useSpace(owner)
 const beforeDigest=cloudPrefs.lastDigest
 await reconcile(folder)
 try{cloudPrefs.remoteFiles=JSON.stringify({provider,path:folder.folderPath,files:[...folder.files.keys()].filter(name=>name.endsWith('.pdf'))})}catch{delete cloudPrefs.remoteFiles}
 if(provider==='google'&&beforeDigest!==cloudPrefs.lastDigest)checkGoogleStorage(token)
 cloudPrefs.synced='Last synced '+new Date().toLocaleString()
 cloudMessage=''
 }finally{syncing=false;syncProgress('');renderGoogleStorage()}
}

let storageEpoch=0,checkingStorage=false,quotaRequest=0
function googleQuota(q){
 if(!q||q.usage==null||!/^[0-9]+$/.test(String(q.usage)))return null
 const used=Number(q.usage),limit=q.limit==null?null:Number(q.limit)
 if(!Number.isFinite(used)||limit!==null&&(!Number.isFinite(limit)||limit<0))return null
 const drive=q.usageInDrive!=null&&Number.isFinite(+q.usageInDrive)?Number(q.usageInDrive):null
 const free=limit===null?null:Math.max(0,limit-used)
 const percent=limit===null?null:limit?Math.min(100,used/limit*100):100
 const severity=free===0?'full':percent>=98?'critical':percent>=90?'low':'ok'
 return {used,drive,limit,percent,free,severity,at:Date.now()}
}
function fmtStorage(bytes){
 const unit=bytes>=2**40?4:bytes>=2**30?3:bytes>=2**20?2:bytes>=1024?1:0
 return (bytes/1024**unit).toLocaleString(undefined,{maximumFractionDigits:2})+' '+['B','KB','MB','GB','TB'][unit]
}
function storedQuota(){
 if(cloudPrefs.provider!=='google')return null
 try{return JSON.parse(cloudPrefs.googleStorage||'null')}catch{return null}
}
function clearGoogleStorage(){
 storageEpoch++;quotaRequest++
 delete cloudPrefs.googleStorage;delete cloudPrefs.quotaWarning;delete cloudPrefs.uploadBlocked
 renderGoogleStorage()
}
function storageAlert(q){
 if(cloudPrefs.uploadBlocked||q?.severity==='full')return 'Google storage full'
 if(q?.severity==='critical')return 'Google storage almost full'
 if(q?.severity==='low')return 'Google storage running low'
 return ''
}
function warnStorageFull(){
 quotaRequest++
 cloudPrefs.uploadBlocked='1';renderGoogleStorage()
 toast('Google storage is full. Local edits are safe. Free space before syncing again.')
}
function storagePanel(box){
 const section=el('section','');section.id='googleStorage';section.setAttribute('aria-live','polite')
 box.append(section);renderGoogleStorage()
}
function renderGoogleStorage(){
 const q=storedQuota(),connected=cloudPrefs.provider==='google',alert=connected?storageAlert(q):''
 const badge=$('#cloudSettings')
 if(badge){
  badge.classList.toggle('storageWarning',!!alert)
  badge.title=alert||'Cloud & sync'
  badge.ariaLabel=alert?'Cloud & sync · '+alert:'Cloud & sync'
 }
 const box=$('#googleStorage')
 if(!box)return
 box.hidden=!connected;box.replaceChildren()
 if(!connected)return
 box.dataset.state=alert?'warning':'normal'
 box.append(el('strong',alert||'Google storage'))
 if(q){
  if(q.limit!==null){
   const meter=el('progress','');meter.max=100;meter.value=q.percent;meter.ariaLabel='Google storage used'
   box.append(meter,el('div',fmtStorage(q.used)+' of '+fmtStorage(q.limit)+' used · '+(q.percent===100?100:Math.floor(q.percent*10)/10)+'%'))
   box.append(el('b',fmtStorage(q.free)+' remaining'))
  }else box.append(el('div',fmtStorage(q.used)+' used · Google did not report a limit'))
  box.append(el('small',(q.drive===null?'':'Drive uses '+fmtStorage(q.drive)+'. ')+'Total includes Gmail, Drive and Photos.'),el('small','Checked '+new Date(q.at).toLocaleString()))
 }else box.append(el('small',syncing||checkingStorage?'Checking storage…':'Storage usage unavailable.'))
 if(cloudPrefs.uploadBlocked)box.append(el('small','Google refused an upload. Free space and retry sync.'))
 const check=button(checkingStorage?'Checking…':'Refresh storage',refreshGoogleStorage)
 check.disabled=syncing||checkingStorage
 const manage=button('Manage storage',()=>{
  const url='https://one.google.com/storage'
  if(ipadUI)window.open(url,'_blank','noopener,noreferrer')
  else nativeCall('openLink',url)
 })
 box.append(actions(check,manage))
}
async function checkGoogleStorage(token){
 const id=++quotaRequest
 try{
  const r=await fetch('https://www.googleapis.com/drive/v3/about?fields=storageQuota(usage,limit,usageInDrive)',{
   headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout?.(10000)
  })
  if(!r.ok)return false
  const q=googleQuota((await r.json()).storageQuota)
  if(!q||id!==quotaRequest||cloudPrefs.provider!=='google')return false
  cloudPrefs.googleStorage=JSON.stringify(q)
  if(q.free>0)delete cloudPrefs.uploadBlocked
  const alert=storageAlert(q)
  if(alert&&cloudPrefs.quotaWarning!==q.severity)toast(alert+' · '+fmtStorage(q.free)+' remaining')
  cloudPrefs.quotaWarning=q.severity
  renderGoogleStorage()
  return true
 }catch{return false}
}
async function refreshGoogleStorage(){
 if(checkingStorage||syncing||cloudPrefs.provider!=='google')return
 const epoch=storageEpoch
 checkingStorage=true;renderGoogleStorage()
 try{
  const token=await nativeCall('auth',{provider:'google',mode:'refresh'})
  if(epoch!==storageEpoch)return
  if(!await checkGoogleStorage(token))throw Error()
 }catch{
  if(epoch===storageEpoch)$('#googleStorage')?.append(el('small','Refresh failed. Check your connection or reconnect Drive.'))
 }finally{
  checkingStorage=false
  const btn=$('#googleStorage button')
  if(btn){btn.disabled=false;btn.textContent='Refresh storage'}
 }
}

const ipadClient="13578863364-ea38poudrfh5quhfu8colr8tlhstu5g7.apps.googleusercontent.com"
// Pointer capture keeps a finger drag on the same surface even across page gaps.
const fingerPans=new Map()
document.addEventListener('pointerdown',e=>{
 if(!scroller.contains(e.target)||e.pointerType!=='touch'||!(writing||eraseMode))return
 if(!stroke?.pencil&&localStorage.fingerInk==='on'&&writing)return
 e.stopImmediatePropagation();e.preventDefault()
 scroller.setPointerCapture(e.pointerId)
 fingerPans.set(e.pointerId,e)
},true)
document.addEventListener('pointermove',e=>{
 const p=fingerPans.get(e.pointerId)
 if(!p)return
 fingerPans.set(e.pointerId,e)
 if(!gesture&&!stroke&&fingerPans.size===1){
  scroller.scrollBy(p.clientX-e.clientX,p.clientY-e.clientY)
 }
},true)
for(const name of ['pointerup','pointercancel','lostpointercapture']){
 document.addEventListener(name,e=>fingerPans.delete(e.pointerId),true)
}
$('#savePdf').title=$('#savePdf').ariaLabel='Save PDF'
window.lumos.exportFile=({bytes,title,asCopy,id})=>{
 if(asCopy&&id)title+=' - copy'
 const file=new File([bytes],title.replace(/\.pdf$/i,'')+'.pdf',{type:'application/pdf'})
 const box=modal('Save As'),url=URL.createObjectURL(file)
 dialog.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
 box.append(el('p','Edits are saved in Lumos. Export a copy to keep in Files or share with another app.'))
 if(navigator.canShare?.({files:[file]}))box.append(button('Share or Save to Files',async()=>{
  try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')toast('Try Download PDF instead.')}
 }))
 const link=el('a','Download PDF');link.href=url;link.download=file.name;box.append(link)
 return false
}
const offlineLabel=el('small','Preparing offline reading…')
offlineLabel.id='offlineState';$('.intro').append(offlineLabel)
async function prepareOffline(){
 try{
  const registration=await navigator.serviceWorker.register('./sw.js')
  const worker=registration.installing
  worker?.addEventListener('statechange',()=>{
   if(worker.state==='redundant'&&!registration.active)offlineLabel.textContent='Offline setup failed · reload online'
  })
  await navigator.serviceWorker.ready
  offlineLabel.textContent='Ready offline · 1.13.0'
  navigator.storage?.persist?.().catch(()=>{})
 }catch{offlineLabel.textContent='Offline setup unavailable · use HTTPS'}
}
prepareOffline()

let accountBusy=false,driveSession,googleLoad
const driveScope='https://www.googleapis.com/auth/drive.file'
function loadGoogle(){
 if(window.google?.accounts?.oauth2)return Promise.resolve()
 return googleLoad??=new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.src='https://accounts.google.com/gsi/client'
  s.onload=resolve
  s.onerror=()=>{googleLoad=null;s.remove();reject(Error('Unable to load Google. Check your connection and reopen this menu.'))}
  document.head.append(s)
 })
}
function hasDrive(){return driveSession&&Date.now()<driveSession.until}
let accountOnly=false
window.lumos.authorize=async({mode})=>{
 if(mode==='refresh'){
  if(!hasDrive())throw Error('Reconnect to Google Drive to resume sync.')
  return driveSession.token
 }
 const response=await new Promise((resolve,reject)=>{
  const client=google.accounts.oauth2.initTokenClient({
   client_id:ipadClient,scope:driveScope,include_granted_scopes:false,
   callback:r=>r.access_token&&google.accounts.oauth2.hasGrantedAllScopes(r,driveScope)?resolve(r):reject(Error('Drive access was not granted.')),
   error_callback:()=>reject(Error('Google sign-in closed. Allow pop-ups and try again.'))
  })
  client.requestAccessToken({prompt:'select_account'})
 })
 const token=response.access_token
 const check=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(permissionId,displayName,photoLink)',{headers:{Authorization:'Bearer '+token}})
 if(!check.ok)throw Error('Cannot verify your Drive account. Check that the Drive API is enabled.')
 const {user}=await check.json()
 if(!user?.permissionId)throw Error('Cannot verify your Drive account.')
 if(cloudPrefs.driveUser&&cloudPrefs.driveUser!==user.permissionId)throw Error('Choose your linked account or disconnect it first.')
 if(!cloudPrefs.driveUser&&!accountOnly&&!confirm((syncPreference()?'Sync selected PDFs and collections':'Sync all local PDFs, annotations, collections and reading progress')+' with the Lumos folder on '+(user.displayName||'this account')+'’s Google Drive?'))throw Error('Sync cancelled.')
 if(!cloudPrefs.driveUser)cloudPrefs.deviceSync=accountOnly?'off':'on'
 cloudPrefs.driveUser=user.permissionId;cloudPrefs.driveName=user.displayName||'Google Drive'
 cloudPrefs.drivePhoto=user.photoLink||"";accountIcon(accountButton,cloudPrefs.drivePhoto);accountButton.title=cloudPrefs.driveName
 driveSession={token,until:Date.now()+Number(response.expires_in)*1000-60000}
 return token
}
const driveButton=$('#cloudSettings')
const accountButton=button('Account',()=>drivePanel(true))
accountButton.id='accountButton'
$('#library article header').append(accountButton)
async function signOutWeb(){
 if(syncing||accountBusy||checkingStorage)return false
 accountBusy=true
 try{
  driveSession=null;cloudMessage='';clearGoogleStorage()
  for(const key of ['provider','drivePhoto','remoteFiles','driveUser','driveName','lastDigest','synced','librarySpace','selection'])delete cloudPrefs[key]
  await useSpace('')
  ipadSync()
  return true
 }finally{accountBusy=false}
}
function drivePanel(account=false){
 const heading=account?'Account':'Google Drive'
 const box=modal(heading),linked=!!cloudPrefs.driveUser
 const status=el('p',syncing?'Syncing…':cloudMessage||cloudPrefs.synced||'')
 box.append(el('p',linked?'Linked to '+cloudPrefs.driveName+(cloudPrefs.deviceSync==='off'?' · Cloud PDFs only':' · Device and cloud PDFs'):account?'Sign in to see your Google Drive library. Your device PDFs stay here and will not be uploaded by signing in.':'Optional sync shares your entire Lumos library with a Lumos folder in Google Drive.'))
 box.append(el('p','Offline edits stay on this iPad. Sync runs while Lumos is open and authorized. Reconnect when the session expires.'),status)
 if(linked)storagePanel(box)
 const run=button(hasDrive()?'Sync now':linked?'Reconnect Google Drive':account?'Sign in with Google':'Connect Google Drive',async()=>{
  if(syncing)return
  accountOnly=account
  run.disabled=true;status.textContent='Connecting…'
  try{await syncCloud('google',!hasDrive(),()=>{
   if(dialog.open&&run.isConnected)close()
  })}
  catch(e){cloudMessage=e.message;if(!dialog.open||!run.isConnected)toast(e.message);if(/401/.test(e.message))driveSession=null}
  if(dialog.open&&$('#heading').textContent===heading)drivePanel(account)
 })
 box.append(run,button('Choose what syncs',()=>selectivePanel()),button('Sync conflicts',conflictPanel))
 run.disabled=syncing||!navigator.onLine||!hasDrive()
 if(!navigator.onLine)status.textContent='Offline · reconnect to sync'
 else if(!hasDrive())loadGoogle().then(()=>run.disabled=syncing).catch(e=>status.textContent=e.message)
 if(linked){
  if(cloudPrefs.deviceSync==='off')box.append(button('Include device PDFs in sync',()=>{
   if(syncing||!confirm('Upload device PDFs, collections, annotations and reading progress to '+cloudPrefs.driveName+' on the next sync?'))return
   cloudPrefs.deviceSync='on';delete cloudPrefs.lastDigest;drivePanel(account)
  }))
  box.append(button(cloudPrefs.autoSync==='off'?'Enable automatic sync':'Pause automatic sync',()=>{
   cloudPrefs.autoSync=cloudPrefs.autoSync==='off'?'on':'off';drivePanel(account)
  }),button('Sign out',async()=>{
   if(await signOutWeb())drivePanel(true)
  }),button('Sign in with another account',async()=>{
   if(await signOutWeb()){
    drivePanel(true)
    await loadGoogle()
    const sign=Array.from(box.querySelectorAll('button')).find(b=>b.textContent==='Sign in with Google')
    if(sign&&!sign.disabled)sign.click()
   }
  }))
 }
}
driveButton.onclick=()=>drivePanel(false)
function ipadSync(){
 accountIcon(accountButton,cloudPrefs.drivePhoto)
 accountButton.title=cloudPrefs.driveName||'Sign in with Google'
 if(!document.hidden&&hasDrive()&&cloudPrefs.driveUser)automaticSync()
 driveButton.textContent=syncing?'Syncing…':cloudPrefs.driveUser&&!hasDrive()?'Reconnect Drive':cloudMessage?'Check sync':'Cloud & sync'
}
setInterval(ipadSync,90000)
window.addEventListener('online',ipadSync)
document.addEventListener('visibilitychange',ipadSync)
ipadSync()
renderGoogleStorage()

async function ipadBookBytes(book){
 let data
 try{data=await api('pdf?id='+book.id)}catch(e){if(!hasDrive()||!navigator.onLine)throw e}
 if(data?.byteLength)return data
 const folder=await cloudFolder('google',driveSession.token)
 const file=book.id+'.pdf'
 if(!folder.files.has(file))throw Error('This PDF is missing from the linked Drive folder.')
 const bytes=new Uint8Array(await (await folder.get(file)).arrayBuffer())
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
 if(hash!==book.id)throw Error('Incomplete Drive download. Sync again.')
 await window.lumos.put(bytes,book.title,true)
 return bytes.buffer
}

await initSpaces();start()