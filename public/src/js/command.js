const method = {
  play:{
    "url":"string",
    "type":/\d+/,
    method:(frame, data)=>{
      //frame.player.cueVideoById(data.url);
      //frame.player.playVideo();
      switch(data.type){
        case "now":
          data.list[0] = data.url;
        break;
        case "before":
          data.list.splice(1, 0, data.url);
        break;
        case "last":
          data.list.push( data.url );
        break;
      }
      //data.list = [1, 2, 3];
    },
  }
};
