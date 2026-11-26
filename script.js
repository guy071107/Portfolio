(function(){
  var root=document.documentElement, btn=document.getElementById("theme");
  try{var t=localStorage.getItem("theme"); if(t) root.setAttribute("data-theme",t);}catch(e){}
  btn.addEventListener("click",function(){
    var dark=root.getAttribute("data-theme")==="dark" ||
      (!root.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var next=dark?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem("theme",next);}catch(e){}
  });
})();
