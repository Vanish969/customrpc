(function(u,s,C,i,r,I,g){"use strict";
const{View:T,ScrollView:_,TouchableOpacity:P}=s.ReactNative,{FormText:o,FormInput:l,FormRow:p,FormSwitchRow:m,FormSection:c}=I.Forms,n=i.storage;
const ce=s.React.createElement;
const h=Date.now(),f="RPC@Reveg",x=i.storage;
const b=C.findByProps("getAssetIds");

const STREAM_RE=/^https?:\/\/(www\.)?(twitch\.tv|youtube\.com)\/\w+/;

function w(){
  return{
    name:"Reveg\xA9",
    application_id:"1054951789318909972",
    flags:0,
    type:0,
    url:"",
    timestamps:{_enabled:!1,start:h},
    assets:{},
    buttons:[{},{}]
  };
}

function L(){
  g.useProxy(n);
  if(!n.selected||!n.selections?.[n.selected]){
    r.logger.warn("[RPC] Resetting invalid profile");
    n.selected="default";
    if(!n.selections)n.selections={};
    if(!n.selections.default)n.selections.default=w();
  }
  const t=g.useProxy(n.selections[n.selected]);
  if(!t.timestamps)t.timestamps={_enabled:!1,start:h};
  if(!t.assets)t.assets={};
  if(!t.buttons)t.buttons=[{},{}];

  const streamBad=Number(t.type)===1&&!!t.url&&!STREAM_RE.test(t.url);
  const streamHelp=streamBad
    ?ce(s.ReactNative.Text,{style:{color:"red"}},"Twitch or YouTube links only (e.g. https://twitch.tv/yourname)")
    :"Streaming type (1) only. Twitch or YouTube link";
  const btnHelp=function(k){
    return t.buttons?.[k]?.label&&!t.buttons?.[k]?.url
      ?ce(s.ReactNative.Text,{style:{color:"red"}},"Required if button label is set")
      :void 0;
  };

  return ce(_,{style:{paddingBottom:24}},
    ce(T,{style:{padding:16}},
      ce(o,{style:{marginBottom:12}},"Configure your custom RPC below."),

      ce(c,{title:"General"},
        ce(m,{label:"Auto Start",subLabel:"Start the rich presence feature whenever Revenge gets launched",value:n.autoStart??!1,onValueChange:function(a){return n.autoStart=a}})
      ),

      ce(P,{style:{backgroundColor:"#5865F2",padding:12,borderRadius:8,alignItems:"center",marginBottom:16},onPress:function(){r.logger.log("[RPC] Manual update");const prof=n.selections?.[n.selected];if(prof)R(prof).catch(function(e){return r.logger.error("[Rich Presence] Send failed:",e)})}},
        ce(o,{style:{color:"white"}},"Update Presence")
      ),

      ce(c,{title:"Basic"},
        ce(l,{title:"Application Name",placeholder:"Discord",value:t.name,onChange:function(a){return t.name=a}}),
        ce(l,{title:"Application ID",placeholder:"1054951789318909972",value:t.application_id,onChange:function(a){return t.application_id=a},keyboardType:"numeric",helpText:"Geeked out stuff but you can use your own bot's application ID"}),
        ce(l,{title:"Activity Type (0-5)",placeholder:"0",value:String(t.type??0),onChange:function(a){return t.type=Number(a)},keyboardType:"numeric",helpText:"0 Playing, 1 Streaming, 2 Listening, 3 Watching, 5 Competing"}),
        ce(l,{title:"Stream URL",placeholder:"https://twitch.tv/yourname",value:t.url,disabled:Number(t.type)!==1,onChange:function(a){return t.url=a},helpText:streamHelp}),
        ce(l,{title:"Details",placeholder:"Competitive",value:t.details,onChange:function(a){return t.details=a}}),
        ce(l,{title:"Details URL",placeholder:"https://example.com",value:t.details_url,disabled:!t.details,onChange:function(a){return t.details_url=a},helpText:"Optional. Link opened when the details line is tapped"}),
        ce(l,{title:"State",placeholder:"Playing Solo",value:t.state,onChange:function(a){return t.state=a}}),
        ce(l,{title:"State URL",placeholder:"https://example.com",value:t.state_url,disabled:!t.state,onChange:function(a){return t.state_url=a},helpText:"Optional. Link opened when the state line is tapped"}),
        ce(l,{title:"Party Size",placeholder:"1",value:String(t.partySize??""),onChange:function(a){return t.partySize=Number(a)},keyboardType:"numeric"}),
        ce(l,{title:"Party Max Size",placeholder:"4",value:String(t.partyMaxSize??""),onChange:function(a){return t.partyMaxSize=Number(a)},keyboardType:"numeric",helpText:"Both size and max are required for the party to show"})
      ),

      ce(c,{title:"Images"},
        ce(l,{title:"Large Image",placeholder:"asset_key or URL",value:t.assets?.large_image,onChange:function(a){return t.assets.large_image=a}}),
        ce(l,{title:"Large Image Text",placeholder:"Displayed on hover",value:t.assets?.large_text,disabled:!t.assets?.large_image,onChange:function(a){return t.assets.large_text=a}}),
        ce(l,{title:"Large Image URL",placeholder:"https://example.com",value:t.assets?.large_url,disabled:!t.assets?.large_image,onChange:function(a){return t.assets.large_url=a}}),
        ce(l,{title:"Small Image",placeholder:"asset_key or URL",value:t.assets?.small_image,onChange:function(a){return t.assets.small_image=a}}),
        ce(l,{title:"Small Image Text",placeholder:"Displayed on hover",value:t.assets?.small_text,disabled:!t.assets?.small_image,onChange:function(a){return t.assets.small_text=a}}),
        ce(l,{title:"Small Image URL",placeholder:"https://example.com",value:t.assets?.small_url,disabled:!t.assets?.small_image,onChange:function(a){return t.assets.small_url=a}}),
        ce(o,{style:{marginLeft:16,marginTop:4}},"Image keys can be Discord app asset names or direct URLs."),
        ce(o,{style:{marginLeft:16,marginTop:2,fontSize:12,opacity:.7}},"External URLs are automatically resized to 512\xD7512.")
      ),

      ce(c,{title:"Timestamps"},
        ce(m,{label:"Enable timestamps",value:t.timestamps._enabled,onValueChange:function(a){return t.timestamps._enabled=a}}),
        ce(l,{title:"Start (ms)",placeholder:"e.g. 1680000000000",value:String(t.timestamps?.start??""),disabled:!t.timestamps._enabled,onChange:function(a){return t.timestamps.start=Number(a)},keyboardType:"numeric"}),
        ce(l,{title:"End (ms)",placeholder:"optional",value:String(t.timestamps?.end??""),disabled:!t.timestamps._enabled,onChange:function(a){return t.timestamps.end=Number(a)},keyboardType:"numeric"}),
        ce(p,{label:"Use current time",subLabel:"Set now as start timestamp",disabled:!t.timestamps._enabled,trailing:p.Arrow,onPress:function(){return t.timestamps.start=Date.now()}})
      ),

      ce(c,{title:"Buttons"},
        ce(l,{title:"Button 1 Label",placeholder:"Label",value:t.buttons?.[0]?.label,onChange:function(a){return t.buttons[0].label=a}}),
        ce(l,{title:"Button 1 URL",placeholder:"https://example.com",value:t.buttons?.[0]?.url,disabled:!t.buttons?.[0]?.label,onChange:function(a){return t.buttons[0].url=a},helpText:btnHelp(0)}),
        ce(l,{title:"Button 2 Label",placeholder:"Label",value:t.buttons?.[1]?.label,onChange:function(a){return t.buttons[1].label=a}}),
        ce(l,{title:"Button 2 URL",placeholder:"https://example.com",value:t.buttons?.[1]?.url,disabled:!t.buttons?.[1]?.label,onChange:function(a){return t.buttons[1].url=a},helpText:btnHelp(1)})
      )
    )
  );
}

function A(e){
  return e===!1||e===0?!0:e==null?!1:typeof e=="string"?e.trim().length>0:Array.isArray(e)?e.length>0:typeof e=="object"?Object.keys(e).length>0:!0;
}

function S(e){
  return JSON.parse(JSON.stringify(e,function(t,a){
    if(a===e)return a;
    if(!(typeof t=="string"&&t.startsWith("_")))return A(a)?a:void 0;
  }));
}

if(!i.storage.selected||typeof i.storage.selected!="string"){
  r.logger.log("[Rich Presence] Initializing default storage");
  i.storage.selected="default";
  i.storage.selections={default:w()};
}

async function y(e,t){
  if(!t)return;
  if(t.startsWith("mp:"))return t;
  let a=[];
  if(!(t.startsWith("http://")||t.startsWith("https://")))try{a=b.getAssetIds(e,[t])}catch{}
  if(!a?.length)try{a=await b.fetchAssetIds(e,[t])}catch{}
  return a?.[0]??t;
}

async function R(e){
  if(e===null){
    s.FluxDispatcher.dispatch({type:"LOCAL_ACTIVITY_UPDATE",activity:null,pid:1608,socketId:f});
    r.logger.log("[Rich Presence] Cleared activity");
    return null;
  }
  r.logger.log("[Rich Presence] Preparing activity:",e);
  const tsEnabled=e.timestamps?._enabled;
  e=S(e);

  if(e.type!==1)delete e.url;
  else if(e.url&&!STREAM_RE.test(e.url)){
    r.logger.warn("[Rich Presence] Invalid stream URL, ignoring:",e.url);
    delete e.url;
  }

  const ps=e.partySize,pm=e.partyMaxSize;
  delete e.partySize;
  delete e.partyMaxSize;
  if(ps>0&&pm>0)e.party={size:[ps,pm]};

  if(tsEnabled){
    if(!e.timestamps)e.timestamps={};
    if(typeof e.timestamps.start!="number")e.timestamps.start=h;
    if(typeof e.timestamps.end!="number"||e.timestamps.end===0)delete e.timestamps.end;
    if(Object.keys(e.timestamps).length===0)delete e.timestamps;
  }else delete e.timestamps;

  if(e.assets){
    try{
      const app=e.application_id;
      const big=await y(app,e.assets.large_image);
      const small=await y(app,e.assets.small_image);
      if(big)e.assets.large_image=big;else{delete e.assets.large_image;delete e.assets.large_text;delete e.assets.large_url}
      if(small)e.assets.small_image=small;else{delete e.assets.small_image;delete e.assets.small_text;delete e.assets.small_url}
      if(Object.keys(e.assets).length===0)delete e.assets;
    }catch(a){
      r.logger.error("[Rich Presence] Failed to resolve asset IDs:",a);
    }
  }

  if(e.buttons?.length){
    e.buttons=e.buttons.filter(function(a){return a&&a.label&&a.url});
    if(e.buttons.length){
      Object.assign(e,{
        metadata:{button_urls:e.buttons.map(function(a){return a.url})},
        buttons:e.buttons.map(function(a){return a.label})
      });
    }else delete e.buttons;
  }else delete e.buttons;

  s.FluxDispatcher.dispatch({type:"LOCAL_ACTIVITY_UPDATE",activity:e,pid:1608,socketId:f});
  r.logger.log("[Rich Presence] Activity sent:",e);
  return e;
}

var d={
  onLoad(){
    const e=i.storage.selections?.[i.storage.selected];
    if(!e){
      r.logger.error("[Rich Presence] Invalid selected profile:",i.storage.selected);
      return;
    }
    if(x.autoStart){
      r.logger.log("[Rich Presence] Auto-start enabled, applying presence");
      R(e).catch(function(t){return r.logger.error("[Rich Presence] Send failed:",t)});
    }
  },
  onUnload(){R(null)},
  settings:L
};

return u.default=d,Object.defineProperty(u,"__esModule",{value:!0}),u;
})({},vendetta.metro.common,vendetta.metro,vendetta.plugin,vendetta,vendetta.ui.components,vendetta.storage);
