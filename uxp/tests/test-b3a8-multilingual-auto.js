/* MPL-2.0. b3a8 regression: manual Auto on a multilingual page with misleading HTML language metadata. */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,'../chrome/content');

function element(name,children,attrs) {
  children=children||[];attrs=attrs||{};
  const e={nodeType:1,nodeName:name.toUpperCase(),firstChild:children[0]||null,
    parentNode:null,nextSibling:null,isContentEditable:false,
    classList:{contains:function(){return false;}},
    getAttribute:function(k){return Object.prototype.hasOwnProperty.call(attrs,k)?attrs[k]:null;},
    getBoundingClientRect:function(){return {top:0,bottom:40,width:500};}};
  children.forEach(function(child,i){
    child.parentNode=e;child.nextSibling=children[i+1]||null;
  });
  return e;
}
function text(value) {
  return {nodeType:3,nodeName:'#text',nodeValue:value,parentNode:null,nextSibling:null};
}

const french='Bonjour ! Je rencontre un problème avec le menu déroulant.';
const czech='Dobrý den, můžete prosím potvrdit, zda se problém projevuje také u vás?';
const frenchNode=text(french),czechNode=text(czech);
const first=element('p',[frenchNode]),second=element('p',[czechNode]);
const body=element('body',[first,second]);
const doc={body,location:{protocol:'https:',hostname:'forums.palemoon.org',port:''},
  documentElement:{getAttribute:function(k){return k==='lang'?'en-US':null;}},
  defaultView:{innerHeight:1000},querySelectorAll:function(){return [];}};

const calls=[];
const provider={};
const settings={
  from:'auto',to:'cs',translationService:'google',apiKey:'',customDictionary:'',
  maxNodes:0,useTwpParagraphEngine:true,translatePageAttributes:false,
  translateIframes:false,translateDynamicContent:false,batchSize:8,
  concurrentRequests:3,timeoutMs:20000,requestDelayMs:0
};
const state={serial:0,running:false,originals:[],lastWritten:new WeakMap(),
  observer:null,dynamicTimer:null,pendingRoots:new Set()};
const ctx=vm.createContext({
  console,Map,Set,WeakMap,Date,Infinity,setTimeout,clearTimeout,
  window:{alert:function(message){throw new Error(message);}},
  TWPUXPAttributes:{collect:function(){return [];}},
  TWPUXPProviders:{
    has:function(name){return name==='google';},
    get:function(){return provider;}
  },
  TWPUXPLanguageCatalog:{has:function(code){return code==='en';}},
  TWPUXPCache:{
    translatePieces:function(_provider,_service,pieces,source,target,_doc,_key,_timeout,callback){
      calls.push({source:source,target:target,texts:pieces.map(function(p){return p.originals.join('');})});
      callback(null,pieces.map(function(p){return p.originals.map(function(){return 'TR:';});}));
    }
  }
});
for(const file of ['languageDetector.js','pageTranslator.js','pageController.js'])
  vm.runInContext(fs.readFileSync(path.join(base,file),'utf8'),ctx,{filename:file});

const controller=ctx.TWPUXPPageController.create({
  getDoc:function(){return doc;},
  getState:function(){return state;},
  getBool:function(name,fallback){return Object.prototype.hasOwnProperty.call(settings,name)?settings[name]:fallback;},
  getInt:function(name,fallback){return Object.prototype.hasOwnProperty.call(settings,name)?settings[name]:fallback;},
  getString:function(name,fallback){return Object.prototype.hasOwnProperty.call(settings,name)?settings[name]:fallback;},
  setString:function(name,value){settings[name]=value;},
  status:function(){},
  prefs:{setBoolPref:function(name,value){settings[name.replace('extensions.twpuxp.','')]=value;}},
  P:'extensions.twpuxp.'
});

function waitForIdle() {
  return new Promise(function(resolve,reject){
    const deadline=Date.now()+1500;
    (function check(){
      if(!state.running){resolve();return;}
      if(Date.now()>deadline){reject(new Error('page translation did not finish'));return;}
      setTimeout(check,5);
    })();
  });
}
async function run(){
  assert.equal(ctx.TWPUXPLanguage.detect(doc),'en',
    'fixture must reproduce the forum page metadata');
  controller.translateCurrentPage('auto','cs');
  await waitForIdle();
  assert.equal(calls.length,1);
  assert.equal(calls[0].source,'auto',
    'manual Auto must not force the document-wide en-US metadata');
  assert.equal(calls[0].texts.length,2);
  assert.equal(calls[0].texts[0],french);
  assert.equal(calls[0].texts[1],czech);
  assert.equal(state.source,'auto');
  controller.restoreCurrentPage();
  assert.equal(frenchNode.nodeValue,french);
  assert.equal(czechNode.nodeValue,czech);

  calls.length=0;
  controller.translateCurrentPage('fr','cs');
  await waitForIdle();
  assert.equal(calls.length,1);
  assert.equal(calls[0].source,'fr','an explicit source language must remain unchanged');
  controller.restoreCurrentPage();

  calls.length=0;
  controller.translateCurrentPage('auto','cs',{automatic:true});
  await waitForIdle();
  assert.equal(calls.length,1);
  assert.equal(calls[0].source,'en',
    'automatic site translation must continue using declared page metadata');
  controller.restoreCurrentPage();
  console.log('PASS b3a8 multilingual forum: manual Auto, explicit source, automatic metadata policy and restore');
}
run().catch(function(error){console.error(error);process.exit(1);});
