import{j as s,o as d}from"./index-CHob6OPv.js";function n({children:a,className:o="",hover:r=!0,delay:t=0,onClick:e,gradient:i=!1}){return s.jsx(d.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5,delay:t,ease:"easeOut"},whileHover:r?{y:-4,scale:1.01}:{},whileTap:e?{scale:.98}:{},onClick:e,className:`
        relative overflow-hidden rounded-2xl
        bg-white/70 dark:bg-gray-900/60
        backdrop-blur-xl border border-white/20 dark:border-gray-700/30
        shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]
        transition-all duration-300
        ${r?"hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)] cursor-pointer":""}
        ${i?"before:absolute before:inset-0 before:rounded-2xl before:p-[1px] before:bg-gradient-to-br before:from-violet-500/20 before:via-transparent before:to-cyan-500/20":""}
        ${o}
      `,children:a})}export{n as G};
