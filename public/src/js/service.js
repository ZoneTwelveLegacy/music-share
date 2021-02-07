const socket = io( location.origin );
const method = {
  play:{
    "url":"string",
    method:(frame, data)=>{
      console.log( data );
      frame.player.cueVideoById(data.url);
      frame.player.playVideo();
    },
  }
};
socket.on("control", (data)=>{
  let met = method[data.method];

  if( (typeof met.method) == "function" ){
    met.method( frame, data );
  }
});

function beNewSlave( key ){
  key = key || (`000000${(~~(Math.random() * 0xffffff)).toString(16)}`).substr(-6);
  console.log("join", key);
  socket.emit("register", {
    ua: navigator.userAgent,
    key,
    model: 0,
  });
}

var frame;
function onYouTubePlayerAPIReady() {
  frame = new youtubeWindow();
  beNewSlave();
}

function youtubeWindow(){
  this.player = new YT.Player('player', {
    height: '480',
    width: '640',
    videoId: 'M7lc1UVf-VE',
    playerVars: {
      autoplay: 1,
    },
    events: {
      onReady: (event) => this.ready( event, this.player ),
      onStateChange: (event) => this.change( event, this.player ),
    }
  });
}

youtubeWindow.prototype.ready = function(event, player){
  //event.target.playVideo();
  //player.mute();
}

youtubeWindow.prototype.change = function(event){
  
}

youtubeWindow.prototype.stop = function(event){

}
