(()=>{
 let retry=false
 const url='game/a3a311cbc68dc978ba20b4e0.js'
 function start(alternate){
    if(window.yunxiStarted||alternate&&retry)return
    if(alternate)retry=true
    const s=document.createElement('script')
    s.src=(alternate?'https://yt19960229-sketch.github.io/yunxi-scroll/':'')+url
    s.integrity='sha384-JXKYIGeEVyw9nath5oMwjCrPNoBtRLRdo+73bGdLM3TgyM+QgA7jMSUpaF/ttTQj'
    s.crossOrigin='anonymous'
    if(!alternate&&location.hostname==='gicp.fun'){
       s.onerror=()=>start(true)
       setTimeout(()=>start(true),4000)
    }
    document.head.appendChild(s)
 }
 start(false)
})()