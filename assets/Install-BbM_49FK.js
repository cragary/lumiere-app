import{d as a,l as n,j as s,L as d}from"./index-DC7F3qzA.js";import{B as m}from"./button-D2bFFCqh.js";import{L as l,H as i}from"./label-CMx85xCJ.js";import{u as x}from"./use-install-state-DRJDwFl0.js";/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],p=a("circle-check",h);/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M8 18L12 22L16 18",key:"cskvfv"}],["path",{d:"M12 2V22",key:"r89rzk"}]],f=a("move-down",k);/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M12 2v13",key:"1km8f5"}],["path",{d:"m16 6-4-4-4 4",key:"13yo43"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}]],u=a("share",j);function g(){const e=n(),t=x();return s.jsxs("main",{className:"mx-auto max-w-md px-4 py-8 text-ink",children:[s.jsxs("header",{className:"mb-6",children:[s.jsx(l,{children:e.install.help_caps}),s.jsx("h1",{className:"mt-1 font-display text-3xl italic leading-none text-ink",children:e.install.help_title})]}),t.kind==="beforeinstall"?s.jsx(N,{onInstall:t.promptInstall}):null,t.kind==="ios-safari"||t.kind==="beforeinstall"?null:s.jsx(y,{}),t.kind==="ios-safari"?s.jsx(_,{}):null,s.jsx("footer",{className:"mt-10 border-t border-divider pt-4 text-xs text-mute",children:s.jsxs(d,{to:"/",className:"font-mono text-xs text-ink-soft hover:text-ink",children:["← ",e.back]})})]})}function N({onInstall:e}){const t=n();return s.jsxs(i,{emphasis:!0,className:"mb-4",children:[s.jsx(l,{children:t.install.android_heading}),s.jsx("div",{className:"mt-3",children:s.jsx(m,{variant:"primary",className:"w-full",onClick:()=>void e(),children:t.install.install_now})})]})}function y(){const e=n();return s.jsx(i,{className:"mb-4",children:s.jsx("p",{className:"text-sm text-ink-soft",children:e.install.not_supported})})}function _(){const e=n(),t=[{icon:u,label:e.install.ios_step_1},{icon:f,label:e.install.ios_step_2},{icon:p,label:e.install.ios_step_3}];return s.jsxs(i,{children:[s.jsx(l,{children:"iOS — Safari"}),s.jsx("ol",{className:"mt-3 space-y-3",children:t.map((r,o)=>{const c=r.icon;return s.jsxs("li",{className:"flex items-start gap-3",children:[s.jsx("span",{className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-paper-alt font-mono text-xs text-ink","aria-hidden":"true",children:o+1}),s.jsxs("div",{className:"flex min-w-0 flex-1 items-start gap-2 pt-1",children:[s.jsx(c,{className:"mt-0.5 h-4 w-4 shrink-0",style:{color:"var(--color-primary)"},"aria-hidden":"true"}),s.jsx("p",{className:"text-sm text-ink",children:r.label})]})]},o)})})]})}export{g as Install};
//# sourceMappingURL=Install-BbM_49FK.js.map
