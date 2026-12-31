(()=>{
 let retry=false
 const url='game/284bdef19804f93ee208a6c6.js'
 function start(alternate){
    if(window.yunxiStarted||alternate&&retry)return
    if(alternate)retry=true
    const s=document.createElement('script')
    s.src=(alternate?'https://yt19960229-sketch.github.io/yunxi-scroll/':'')+url
    s.integrity='sha384-nMYBKUXuqyfrVGIO6Lb6zcJ2sOqP7moIOiZN2sEDOU2dVGrmWqMOKn2KicU5I/1z'
    s.crossOrigin='anonymous'
    if(!alternate&&location.hostname==='gicp.fun'){
       s.onerror=()=>start(true)
       setTimeout(()=>start(true),4000)
    }
    document.head.appendChild(s)
 }
 start(false)
})()