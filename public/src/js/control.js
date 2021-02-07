const socket = io( location.origin );

socket.on("register", (data)=>{
  if( data.result ){
    showPanel( true );
  }else{
    
  }
})

function showPanel(v = false){
  document.querySelector("#control").style.display = v?"contents":"none";
  document.querySelector("#register").style.display   = v?"none":"contents";
}

window.onload = function(){
  showPanel( false );
  document.querySelector("#login").onclick = login;
  for(let el of document.querySelectorAll("form")){
    console.log( el );
    el.onsubmit = (form, a) => {
      let formName = form.target.getAttribute("name");
      controlMethod( formName, form.target );
      return false;
    }
  }
}

function controlMethod( target, form ){
  let json = new Object();
  json.method = target;
  for(let el in method[target]){
    console.log( el );
    if(el=="method")continue;
    json[el] = ( form.elements.namedItem(el).value );
  }
  console.log( json );
  socket.emit("control", json);
}

function login(){
  let key = document.querySelector('#register > [name="key"]').value;
  socket.emit("register", {
    ua: navigator.userAgent,
    model:1,
    key, 
  });

}
