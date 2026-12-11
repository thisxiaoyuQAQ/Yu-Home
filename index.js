setTimeout(() => {
  console.clear();
  var e = "%c";
  var n =
    "color:#ffb501;text-shadow:5px 5px 2px #fff, 5px 5px 2px #373E40, 5px 5px 5px #A2B4BA, 5px 5px 10px #82ABBA;font-weight:bolder;font-size:50px";
  console.info(e + "你好，我是 Zhi Yu。\r\n", n);
  const musicLogCss = 'color: #78c08c;font-size: 20px;font-weight:bolder;'
  console.info(e + "热爱技术与创意，保持好奇，持续学习。\r\n\r\n", musicLogCss);
}, 3000);

window.oncontextmenu = function (event) {
  event.preventDefault();
  return false;
};

document.addEventListener('keydown',function(event){
  event = window.event || event
  if(window.event && window.event.keyCode == 123) {
      // event.keyCode =0;
      event.returnValue = false
  }
})
