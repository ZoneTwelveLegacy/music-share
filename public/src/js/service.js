const socket = io( location.origin );

var list = [];
var current = null;

socket.on("control", (data)=>{
  let met = method[data.method];
  data.list = list;
  if( (typeof met.method) == "function" ){
    met.method( frame, data );
    console.log( data );
  }
  list = data.list;
  apply( list );
});

function apply( list ){
  if( current!=list[0] ){
    frame.player.cueVideoById( list[0] );
    frame.player.playVideo();
    current = list[0];
  }
}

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
  this.list = [];
  this.current = null;
}

youtubeWindow.prototype.ready = function(event, player){
  //event.target.playVideo();
  //player.mute();
}

youtubeWindow.prototype.change = function(event){
  console.log( event );
  if( event.data==0 ){
    list.spilice(0, 1);
    console.log( "next" );
    apply( list );
  }
}

youtubeWindow.prototype.stop = function(event){

}
