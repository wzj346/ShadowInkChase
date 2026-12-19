import puppeteer from 'puppeteer';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const dir=fs.mkdtempSync(join(tmpdir(),'huimo-check-'));
console.log(dir);
const browser=await puppeteer.launch({headless:true,args:[...(process.getuid?.()===0?['--no-sandbox']:[]),'--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>{if(!errors.includes(e.message)){console.error(e);errors.push(e.message)}});
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());if(['error','warn'].includes(m.type()))console.log(m.text().slice(0,400))});
  await page.setRequestInterception(true);
  page.on('request',r=>r.url().startsWith('http')?r.respond({status:200,contentType:'text/css',body:''}):r.continue());
  page.on('error',e=>console.error('Page error',e.message));
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const click=async sel=>{await page.click(sel);await sleep(200)};
  const txt=sel=>page.$eval(sel,el=>el.textContent);
  const snap=async name=>{
    await sleep(640);console.log(name,await txt('#place'),await txt('#who'));
    await page.screenshot({path:dir+'/'+name+'.png'});
  };
  await page.setViewport({width:1200,height:760});
  const waterTest=process.argv.includes('--water');
  const auroraTest=process.argv.includes('--aurora');
  const povTest=process.argv.includes('--pov');
  const motion=process.argv.includes('--motion')||waterTest||auroraTest||povTest;
  await page.goto(new URL(motion?'index.template.html':'index.html',import.meta.url).href);
  if(motion){
    await page.addStyleTag({path:'css/main.css'});
    // Step the real scene on a fixed clock, without adding hooks to the shipped page.
    const {build}=await import('esbuild');
    const test=fs.readFileSync('js/scene.js','utf8')+`
      $('#workspace').classList.remove('active');space.classList.add('active');
      initScene();
      const actor=flock.blobs.find(b=>b.d.gift==='遁影');
      follow(actor,true);actor.sign=1;actor.floor=true;actor.p.set(8.22,0,-1.12);
      view.yaw=-Math.atan2(1,.25);view.r=view.dist=7;view.center.copy(actor.p);
      let stamp=0;
      window.tickScene=n=>{
        while(n-->0)update(stamp+=50);
        return {crossing:actor.crossing?.deck.id,x:actor.p.x,land:ground(actor.p)?.s.id};
      };
      let host,started;
      window.setHost=gift=>{
        if(host){flock.stop(host);host.p.set(-2,0,3)}
        follow(actor,true);actor.p.set(3.9,0,6.5);actor.floor=true;
        host=flock.blobs.find(b=>b!==actor&&!b.local&&b.d.gift===gift);
        flock.stop(host);host.mode='held';host.p.set(3.9,0,5.3);host.sign=1;host.floor=true;
        view.yaw=0;view.center.copy(actor.p);view.r=5.6;window.tickScene(2);
        const aimPoint=host.p.clone().add(v(0,.37,0)).project(camera);
        cursor.set(aimPoint.x,aimPoint.y);hitchShadow();
        if(player!==host)throw Error('wrong host: '+player.d.gift);
        host.mode='idle';host.delay=3;
        started=bond.until-10000;
        return actor.d.gift;
      };
      window.borrowState=(age=0)=>{
        if(age){
          const real=performance.now;
          performance.now=()=>started+age;
          checkBorrow();hud();
          performance.now=real;
        }
        return {gift:player.d.gift,host:actor.host===host,original:actor.d.gift,mode:host.mode,fly:host.fly,
          jump:host.vel.y,storm:!!flock.wind.storm,metal:flock.metal.count,cast:host.cast,water:host.waterJumps,
          z:host.p.z,hidden:!actor.root.visible,linked:actor.p.equals(host.p)};
      };
      window.testResize=resize;
      window.peachView=()=>{
        window.tickScene(1);
        const {pet,root,shadow}=companion;
        return {visible:root.visible,shadow:shadow.visible,following:pet.leader===player&&!pet.distant};
      };
      window.auroraView=(r,downhill)=>{
        const b=flock.blobs.find(b=>!b.local&&b.d.gift==='普通');
        follow(b,true);b.sign=1;b.swim=true;b.floor=false;
        const yaw=55*Math.PI/180;
        b.p.copy(nodes.aurora.p).add(v(Math.sin(yaw)*r,0,-Math.cos(yaw)*r)).setY(sea-.26);
        view.yaw=(downhill?0:Math.PI)-yaw;
        view.angle=.28;view.center.copy(b.p);view.r=view.dist=5.6;
        window.tickScene(2);
        let clearance=Infinity;
        for(let i=0;i<=100;i++){
          const p=view.center.clone().lerp(camera.position,i/100);
          clearance=Math.min(clearance,p.y-landY(p.x,p.z));
        }
        return {land:b.floor,wet:b.swim,clearance,y:b.p.y};
      };
      window.testCompass=()=>{
        view.yaw=-Math.PI/2;window.tickScene(1);
      };
      window.setupWind=()=>{
        const b=flock.blobs.find(b=>!b.local&&b.d.gift==='御风');
        follow(b,true);b.sign=1;b.p.set(137,24,13);
        b.fly=false;b.floor=false;view.yaw=0;view.center.copy(b.p);
      };
      window.sampleSpeed=(n,pursuing=false)=>{
        player.pursuing=pursuing;player.bonus=pursuing?3:0;
        while(n-->0)drive(.025);
        return player.vel.length();
      };
      window.setupWater=(place)=>{
        const b=flock.blobs.find(b=>!b.local&&b.d.gift==='御水');
        follow(b,true);b.sign=1;view.yaw=0;view.angle=.37;
        if(place==='deep'){
          b.p.set(137,sea-4,13);b.swim=true;b.floor=false;
          for(let i=0;i<120;i++)flock.update(.025,now+=.025,b,1,b.p);
        }else{
          b.p.set(137,sea+.11,13);b.swim=true;b.floor=false;
        }
        view.center.copy(b.p);view.r=view.dist=7;window.tickScene(1);
      };
      window.bubblePoint=(init)=>{
        const x=flock.blobs[0];
        if(init){flock.stop(x);x.delay=10;x.p.copy(player.p).add(v(1.42,0,-.25));x.sign=1}
        window.tickScene(1);
        const p=x.p.clone().add(v(0,.4,0)).project(camera);
        return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2];
      };
      window.waterStatus=()=>({bubbles:flock.water.art.shells.filter(s=>s.visible).length,jumps:player.waterJumps,
        vertical:player.vel.y,speed:Math.hypot(player.vel.x,player.vel.z),drops:flock.water.count(player),wave:!!flock.water.tide,jet:player.jet,flowing:player.flowing});
      window.tickScene(1);
    `;
    const code=await build({stdin:{contents:test,resolveDir:process.cwd()+'/js'},bundle:true,write:false});
    await page.addScriptTag({content:code.outputFiles[0].text});
    const frame=n=>page.evaluate(k=>window.tickScene(k),n);
    if(povTest){
      const peach=()=>page.evaluate(()=>window.peachView());
      const hidden={visible:false,shadow:false,following:false};
      assert.ok((await peach()).visible);
      await page.keyboard.press('v');
      assert.deepEqual(await peach(),hidden);
      await frame(3);await snap('first-person');
      await page.keyboard.press('c');
      assert.ok((await peach()).visible);
      await page.keyboard.press('c');
      assert.deepEqual(await peach(),hidden);
      await page.setViewport({width:390,height:844});
      await page.evaluate(()=>window.testResize());
      await click('#pov');
      const back=await peach();
      assert.ok(back.visible&&back.following);
      await click('#pov');
      assert.deepEqual(await peach(),hidden);
      await snap('first-person-phone');
      assert.deepEqual(errors,[]);
    }else if(auroraTest){
      for(const [name,r,downhill] of [['sea',205,false],['uphill',184,false],['downhill',184,true],['stuck',165,true]]){
        const result=await page.evaluate((r,downhill)=>window.auroraView(r,downhill),r,downhill);
        console.log(name,result);
        assert.ok(result.clearance>.1);
        assert.equal(result.wet,name==='sea');
        assert.equal(result.land,name!=='sea');
        await snap('aurora-'+name);
      }
      assert.deepEqual(errors,[]);
    }else if(waterTest){
      const status=()=>page.evaluate(()=>window.waterStatus());
      await page.evaluate(()=>window.setupWater('deep'));
      assert.equal((await status()).drops,12);await snap('shoal');
      await page.evaluate(()=>window.setupWater('sea'));
      assert.equal(await txt('#sinan b'),'北 0°');
      assert.match(await txt('#sinan b + span'),/上岸 \d+ 米/);
      await page.mouse.click(...await page.evaluate(()=>window.bubblePoint(true)));
      await frame(4);assert.equal((await status()).bubbles,1);await snap('bubble');
      await page.mouse.click(...await page.evaluate(()=>window.bubblePoint(false)));await frame(1);
      assert.equal((await status()).bubbles,0);
      await page.keyboard.press('r');await frame(8);
      assert.equal((await status()).drops,12);await snap('surf');
      await page.keyboard.press('q');await frame(5);await snap('lotus');
      const firstJump=await status();
      assert.equal(firstJump.jumps,1);
      assert.ok(firstJump.vertical>0);
      assert.equal(firstJump.speed,0);
      await page.keyboard.down('Shift');await frame(2);await page.keyboard.up('Shift');
      assert.ok((await status()).jet>0);assert.equal((await status()).drops,12);
      assert.ok(Math.abs((await status()).speed-22)<1e-5);
      await page.setViewport({width:390,height:844});await page.evaluate(()=>window.testResize());
      await page.evaluate(()=>window.tickScene(1));await snap('water-phone');
      await click('#map-btn');await snap('pin-phone');assert.equal(await txt('#atlas-pin text'),'我');
      assert.equal(await txt('#map-heading'),'视线 北 0°');
      assert.ok(await page.$$eval('.dock-marks path',els=>els.length>=40));
      await click('#dock-toggle');
      assert.equal(await page.$eval('.dock-marks',g=>getComputedStyle(g).display),'none');
      await click('#dock-toggle');await click('#atlas-close');
      await page.evaluate(()=>window.testCompass());
      assert.equal(await txt('#sinan b'),'东 90°');
      assert.equal(await page.$eval('#sinan .spoon',el=>el.getAttribute('transform')),'rotate(-90)');
      await click('#map-btn');
      assert.equal(await txt('#map-heading'),'视线 东 90°');
      assert.equal(await page.$eval('#atlas-pin .direction',el=>el.getAttribute('transform')),'rotate(90)');
      await page.select('#atlas-find','home');await snap('central-docks');
      await click('#atlas-close');assert.deepEqual(errors,[]);
      await frame(2);
      await page.keyboard.down('w');await page.keyboard.press('q');await frame(1);
      const secondJump=await status();
      assert.ok(secondJump.vertical>0&&secondJump.jumps===2);
      assert.ok(Math.abs(secondJump.speed-6)<1e-5);
      assert.equal(secondJump.drops,12);
      await page.keyboard.up('w');await frame(1);
      assert.equal((await status()).speed,0);
      console.log('Q 原地向上跳，W + Q 连跳水平速度 6 米/秒，穿流 22 米/秒，松开方向键停止');
      await page.evaluate(()=>window.setupWind());
      const speed=(n=1,hunter=false)=>page.evaluate((k,h)=>window.sampleSpeed(k,h),n,hunter);
      await page.keyboard.down('w');assert.equal(await speed(),6);
      await page.keyboard.down('Shift');assert.equal(await speed(),16);
      await page.keyboard.up('Shift');assert.equal(await speed(),6);
      await page.keyboard.press('f');await speed(80);await page.keyboard.down('Shift');
      const single=await speed();
      assert.ok(single>12&&single<15);
      await page.keyboard.up('Shift');await speed();
      await page.keyboard.press('Shift');await page.keyboard.down('Shift');
      assert.ok(Math.abs(await speed()-single)<1e-6,'double Shift should keep normal acceleration');
      assert.ok(Math.abs(await speed(60)-24)<.001);
      await page.keyboard.down('Space');
      assert.ok(Math.abs(await speed(60)-24)<.001,'diagonal flight');
      assert.ok(Math.abs(await speed(60,true)-27)<.001);
      await page.keyboard.up('Shift');assert.ok(Math.abs(await speed(80)-12)<.001);
      await page.keyboard.up('Space');await page.keyboard.up('w');
      console.log('地面加速、连续按 Shift、斜向飞行、追逐和松开恢复通过');
    }else{
    await page.keyboard.down('q');await page.keyboard.down('Shift');await page.keyboard.down('w');
    assert.equal((await frame(3)).crossing,'gate');
    await snap('ink-road');
    await page.keyboard.up('w');await page.keyboard.up('Shift');
    assert.equal((await frame(8)).land,'gate');
    await page.keyboard.up('q');await frame(1);
    await snap('gate-landing');
    const state=age=>page.evaluate(t=>window.borrowState(t),age);
    const press=key=>page.keyboard.press(key);
    for(const gift of ['御风','御金','空间','御水','普通']){
      assert.equal(await page.evaluate(g=>window.setHost(g),gift),'遁影');
      assert.ok((await txt('#who')).includes(gift));
      if(gift==='御风'){
        await press('g');await press('f');await frame(2);
        const s=await state();assert.ok(s.fly&&s.storm&&s.hidden&&s.linked);
        await snap('borrow-wind');
      }else if(gift==='御金'){
        await press('g');await press('Space');await frame(1);
        const s=await state();assert.ok(s.jump>0&&s.metal>0&&!s.fly);
      }else{
        await press('q');await frame(1);
        const s=await state();
        if(gift==='空间'){
          assert.ok(s.z<0);
          await page.keyboard.down('q');await sleep(260);await frame(1);
          assert.ok(!await page.$eval('#scope',el=>el.hidden));
        }else if(gift==='御水')assert.equal(s.water,1);
        else assert.ok(s.cast>0);
      }
      assert.equal((await state(9999)).gift,gift);
      const s=await state(10000);
      if(gift==='空间'){
        await page.keyboard.up('q');assert.ok(await page.$eval('#scope',el=>el.hidden));
      }
      assert.ok(s.host&&s.gift==='遁影'&&s.original==='遁影'&&!s.fly&&!s.storm&&!s.metal&&s.mode!=='player');
      await press('r');await frame(1);assert.ok(!(await state()).host);
    }
    await page.evaluate(()=>window.setHost('御风'));await press('f');await press('r');await frame(1);
    const s=await state();assert.ok(!s.host&&!s.fly&&s.gift==='遁影');
    console.log('五类天赋借用、10 秒到期、恢复跟随和提前跃出通过');

    assert.deepEqual(errors,[]);
    }
  }else{
  await click('#enter-space');await sleep(1800);
  if(process.argv.includes('--water-live')){
    await click('#skills');await click('[data-gift="御水"]');
    const visit=async id=>{
      await click('#map-btn');await page.select('#atlas-find',id);await click('#journey');
      assert.ok((await txt('#who')).includes('御水'));
    };
    await visit('palace');
    await page.waitForFunction(()=>document.querySelector('#pearls').textContent==='12 / 12');
    await snap('deep-water');
    await visit('lotusLake');await sleep(1200);
    assert.equal(await txt('#pearls'),'12 / 12');
    await page.keyboard.press('q');await page.waitForFunction(()=>document.querySelector('#cast').textContent==='空中再跳');
    await page.keyboard.press('q');await page.waitForFunction(()=>document.querySelector('#cast').textContent==='踏莲再跳');
    await page.keyboard.press('q');await page.waitForFunction(()=>document.querySelector('#pearls').textContent==='11 / 12');
    await snap('triple');
    await page.setViewport({width:390,height:844});
    await click('#map-btn');await click('#atlas-locate');assert.equal(await txt('#atlas-pin text'),'我');
    await snap('me');await click('#atlas-close');
    await click('#tide');await page.waitForFunction(()=>document.querySelector('#who').textContent.includes('乘浪'));
    await snap('mobile-tide');assert.deepEqual(errors,[]);
  }else if(process.argv.includes('--art')){
    const cdp=await page.createCDPSession();
    await cdp.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:dir});
    assert.equal(await page.$eval('#grain',el=>el.closest('.mode').classList.contains('active')),false);
    async function exportPNG(name){
      await page.keyboard.press('o');
      for(let i=0;i<80;i++){
        const f=fs.readdirSync(dir).find(f=>f.startsWith('山海画卷-青绿山水-')&&f.endsWith('.png'));
        if(f){
          const data=fs.readFileSync(dir+'/'+f);
          assert.equal(data.readUInt32BE(16),page.viewport().width);
          assert.equal(data.readUInt32BE(20),page.viewport().height);
          fs.renameSync(dir+'/'+f,dir+'/'+name+'.png');return;
        }
        await sleep(150);
      }
      assert.fail('PNG export timed out');
    }
    await page.setViewport({width:1760,height:1100});await page.mouse.move(10,500);
    await page.keyboard.press('h');await sleep(900);await exportPNG('clear-home');await page.keyboard.press('h');
    await page.setViewport({width:940,height:620});
    await click('#map-btn');await page.select('#atlas-find','port');await click('#inspect');await sleep(1200);
    await click('#settings-toggle');
    for(const mode of ['rain','night','line','mist']){
      assert.equal(await page.$('#paperGrain'),null);
      await page.select('#ctl-quality',({rain:'med',line:'low',night:'high',mist:'auto'})[mode]);
      await page.select('#ctl-universe',mode);await sleep(500);
      await click('#panel-fold');await snap(mode);await click('#settings-toggle');
    }
    await click('#panel-fold');await click('#map-btn');await page.select('#atlas-find','mirrorSky');await click('#journey');
    await sleep(800);await page.keyboard.press('p');await sleep(500);
    for(const k of ['w','d','s']){
      await page.keyboard.down(k);await sleep(1000);await page.keyboard.up(k);
    }
    await page.keyboard.press('h');
    await snap('art');await exportPNG('kept');
    await page.keyboard.press('h');await page.keyboard.press('p');
    await page.setViewport({width:390,height:844});
    await click('#journal-btn');await snap('phone-journal');
    await click('#journal-close');await click('#settings-toggle');await snap('phone-settings');
    assert.deepEqual(errors,[]);
  }else
  if(process.argv.includes('--world')){
    await click('#journal-btn');await snap('journal');
    await click('#wish-trip');
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('mojing-v1')).journal?.wishes.length>0);
    await snap('port');
    await click('#map-btn');assert.equal(await txt('#atlas-pin text'),'我');
    const pos=await page.$eval('#atlas-pin',e=>e.getAttribute('transform'));
    await page.select('#atlas-find','aurora');
    assert.equal(pos,await page.$eval('#atlas-pin',e=>e.getAttribute('transform')));
    await click('#atlas-locate');assert.ok((await txt('#station')).includes('浮灯港'));
    await snap('located');await click('#atlas-close');
    await click('#journal-btn');await click('[data-leaf="1"]');await snap('memory');
    await click('[data-leaf="2"]');await click('#see-home');await sleep(1200);await snap('shelf');
    await click('#settings-toggle');
    for(const mode of ['rain','night','line','mist'])await page.select('#ctl-universe',mode);
    await click('#paint');await page.keyboard.down('w');await sleep(800);await page.keyboard.up('w');await snap('paint');
    await page.keyboard.press('p');await click('#settings-toggle');await click('#erase');await click('#panel-fold');
    await click('#map-btn');await page.select('#atlas-find','palace');await click('#journey');
    await page.waitForFunction(()=>document.querySelector('#who').textContent.includes('潜水'));
    await sleep(1000);await snap('deep');
    await page.keyboard.down('Space');
    await page.waitForFunction(()=>document.querySelector('#who').textContent.includes('游泳'));
    await page.keyboard.up('Space');await page.keyboard.press('e');
    await page.waitForFunction(()=>document.querySelector('#who').textContent.includes('行舟'));
    await snap('boat');assert.deepEqual(errors,[]);
  }else
  if(process.argv.includes('--talents')){
    const press=key=>page.keyboard.press(key);
    const waitText=(sel,part)=>page.waitForFunction((s,p)=>document.querySelector(s)?.textContent.includes(p),{timeout:7000},sel,part);
    const choose=async name=>{
      await press('t');await click('[data-gift="'+name+'"]');await waitText('#who',name);
    };
    await click('#map-btn');await click('[data-zone="bamboo"] rect');await click('#inspect');await sleep(1100);
    await choose('御风');
    await press('r');await waitText('#wind-storm','旋风');
    await press('e');await sleep(1800);await snap('whirl');
    await page.keyboard.down('q');await waitText('#cast','吹风中');await snap('blow');
    await page.keyboard.up('q');await waitText('#cast','风爆');
    await page.mouse.move(550,290);await page.mouse.down({button:'right'});
    await page.waitForSelector('#wind-pull.on',{timeout:5000});await snap('pull');
    await page.mouse.up({button:'right'});await press('q');
    await press('f');await waitText('#wind-fly','落下');await snap('wind-flight');
    await page.keyboard.down('Space');await sleep(600);await page.keyboard.up('Space');await snap('hover');
    await press('f');await waitText('#wind-fly','乘风');
    await choose('空间');
    await sleep(1000);await page.keyboard.down('q');await page.waitForSelector('#scope.ink-eye',{visible:true,timeout:7000});
    await page.mouse.wheel({deltaY:-1600});await waitText('#scope output','12.0×');
    await page.mouse.wheel({deltaY:1250});await sleep(500);await snap('eye');
    if(!await page.$eval('#scope',el=>el.classList.contains('valid'))){
      await page.keyboard.down('ArrowDown');await page.waitForSelector('#scope.valid',{timeout:5000});await page.keyboard.up('ArrowDown');
    }
    await page.keyboard.up('q');await page.waitForSelector('#ink-return',{visible:true,timeout:6000});
    await snap('return');await press('r');await waitText('#space-hint','回到了');
    await page.keyboard.down('q');await page.waitForSelector('#scope',{visible:true});
    await page.mouse.click(400,400,{button:'right'});await page.keyboard.up('q');
    assert.ok(await page.$eval('#scope',e=>e.hidden));
    for(let i=0;i<4;i++)await press('q');
    await waitText('#cast','向前瞬移');
    await choose('遁影');await page.keyboard.down('q');await waitText('#cast','贴地');
    await press('r');await waitText('#who','附影 · ');
    await page.keyboard.up('q');await snap('attached');await press('r');await waitText('#cast','化影疾行');
    await page.keyboard.down('q');await page.keyboard.down('w');await sleep(300);await snap('shadow');await page.keyboard.up('w');await page.keyboard.up('q');
    await waitText('#cast','化影疾行');
    await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
    await click('#enter-space');await page.waitForSelector('#gold',{visible:true});
    await choose('御风');await click('#wind-storm');await snap('mobile-wind');
    await choose('遁影');
    async function touch(sel){
      const pos=await page.$eval(sel,e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
      await page.touchscreen.touchStart(...pos);
    }
    await touch('#surge');await waitText('#cast','贴地');await page.touchscreen.touchEnd();await waitText('#cast','化影疾行');
    await touch('#cast');await waitText('#cast','贴地');await page.touchscreen.touchEnd();await waitText('#cast','化影疾行');
    await choose('空间');await touch('#blink-sight');await page.waitForSelector('#scope',{visible:true});
    await snap('mobile-eye');await page.touchscreen.touchEnd();
    assert.ok(await page.$eval('#scope',e=>e.hidden));
    assert.deepEqual(errors,[]);
  }else if(process.argv.includes('--metal')){

    await click('#map-btn');await click('[data-zone="bamboo"] rect');await click('#journey');
    await page.waitForFunction(()=>document.querySelector('#place').textContent==='听竹谷');
    await page.keyboard.press('r');await sleep(600);console.log('crew',await txt('#carry'),await txt('#who'),await txt('#space-hint'));
    await page.waitForFunction(()=>document.querySelector('#carry').textContent.includes('6'));
    await page.keyboard.press('q');
    assert.equal(await txt('#cast'),'踏金连跳');
    await snap('party');
    await page.keyboard.down('q');
    await page.waitForSelector('#scope.valid',{visible:true,timeout:8000});
    await page.mouse.wheel({deltaY:-200});
    await snap('scope');console.log(await txt('#scope output'));
    await page.keyboard.up('q');
    await page.waitForFunction(()=>document.querySelector('#space-hint').textContent.includes('踏金跃进'));
    await page.waitForFunction(()=>document.querySelector('#cast').textContent==='踏金连跳');
    await page.keyboard.down('q');await page.waitForSelector('#scope',{visible:true});
    await page.mouse.down({button:'right'});await page.mouse.up({button:'right'});await page.keyboard.up('q');
    assert.ok(await page.$eval('#scope',el=>el.hidden));
    // Pick the left front passenger independently before dropping the group.
    await snap('passengers');
    await page.mouse.click(451,280);
    await page.waitForFunction(()=>document.querySelector('#carry').textContent.includes('5'),{timeout:3500});
    await click('#carry');await page.waitForFunction(()=>document.querySelector('#carry').textContent==='接伙伴');
    await click('#cast');assert.equal(await txt('#cast'),'踏金连跳');
    await page.keyboard.press('Space');
    await page.screenshot({path:dir+'/step.png'});
    await page.keyboard.press('Space');
    await page.keyboard.down('Space');await sleep(710);
    assert.equal(await txt('#rise'),'跳');
    assert.ok(await page.$eval('#sink',el=>el.hidden));
    await page.keyboard.up('Space');
    await page.keyboard.down('Shift');await page.keyboard.down('w');await sleep(520);
    await page.keyboard.up('w');await page.keyboard.up('Shift');
    await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
    if(!await page.$eval('#space',el=>el.classList.contains('active'))){
      await click('#enter-space');await page.waitForSelector('#gold',{visible:true});await click('#gold');
    }
    await page.waitForSelector('#sight',{visible:true});
    await snap('touch-metal');
    const pos=await page.$eval('#sight',el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
    await page.touchscreen.touchStart(...pos);
    await page.waitForSelector('#scope',{visible:true,timeout:6000});
    await page.touchscreen.touchMove(pos[0]-35,pos[1]+22);await page.touchscreen.touchEnd();
    assert.ok(await page.$eval('#scope',el=>el.hidden));
    assert.deepEqual(errors,[]);
  }else{
  await snap("all");assert.deepEqual(errors,[]);
  assert.equal(await txt('#population'),'24');
  for(const id of ['yard','lake','below','isle']){
    await click('[data-at='+id+']');await snap(id);
  }
  await click('#embody-btn');await snap('gate');
  await click('#interact');await snap('portal');
  assert.equal(await txt('#place'),'倒悬庭');
  await page.keyboard.press('e');await sleep(600);assert.equal(await txt('#place'),'月门浮岛');
  await page.keyboard.press('Escape');await click('#gold');await snap('gold');
  assert.equal(await txt('#cast'),'踏金连跳');
  await page.keyboard.down('Space');await sleep(700);await page.keyboard.up('Space');
  await page.keyboard.press('v');await snap('first');
  const locked=()=>page.evaluate(()=>document.pointerLockElement?.id==='scene-canvas');
  const waitLock=async value=>page.waitForFunction(v=>(document.pointerLockElement?.id==='scene-canvas')===v,{timeout:5000},value);
  assert.equal(await txt('#steering'),'航向跟随');
  await page.keyboard.down('w');await waitLock(true);
  await page.keyboard.down('a');await sleep(350);await page.keyboard.up('a');
  await page.keyboard.up('w');await waitLock(false);
  await page.keyboard.press('Tab');assert.equal(await txt('#steering'),'自由探索');
  await waitLock(true);
  await page.mouse.move(430,350);await page.mouse.move(550,365);
  await page.mouse.down({button:'right'});await page.mouse.move(620,365);await page.mouse.up({button:'right'});
  await page.keyboard.down('Alt');await waitLock(false);
  await page.keyboard.up('Alt');await waitLock(true);
  await page.keyboard.press('c');await snap('overhead');
  assert.equal(await txt('#overhead'),'还原');
  await page.keyboard.press('c');assert.ok(await locked());
  await page.keyboard.press('Tab');await waitLock(false);
  assert.equal(await txt('#steering'),'自由拖拽');
  await page.keyboard.press('Tab');assert.equal(await txt('#steering'),'航向跟随');
  await page.keyboard.press('Escape');
  await click('[data-at=all]');
  for(const id of ['town','temple','bamboo','pool','lotusLake']){
    await click('#map-btn');
    if(id==='town')await snap('atlas');
    await click('[data-zone="'+id+'"] rect');
    assert.ok((await txt('#station')).includes('24 只'));
    await click('#inspect');await sleep(700);await snap(id);
  }
  await page.keyboard.press('t');
  assert.equal(await page.$$eval('.skill-choice',buttons=>buttons.length),6);
  await snap('abilities');
  for(const gift of ['御水','遁影','御风','普通','空间','御金']){
    if(gift!=='御水')await click('#skills');
    await click('[data-gift="'+gift+'"]');
    assert.ok((await txt('#who')).includes(gift),gift+' should be selected');
    if(gift==='御水'){
      assert.equal(await txt('#cast'),'水球连跳');
      await page.keyboard.down('q');await snap('water');await page.keyboard.up('q');
      await page.waitForFunction(()=>document.querySelector('#cast').textContent==='空中再跳');
      await click('#cast');
      await page.waitForFunction(()=>document.querySelector('#cast').textContent.includes('踏莲再跳'));
    }else{
      await page.keyboard.press('q');
      if(gift==='御金')assert.equal(await txt('#cast'),'踏金连跳');
    }
  }
  await click('#map-btn');await click('[data-zone="mirror"] rect');await click('#journey');
  await sleep(1100);assert.equal(await txt('#interact'),'穿月门');
  await click('#interact');await sleep(800);assert.equal(await txt('#place'),'云上天宫');
  await click('[data-at=all]');await click('#settings-toggle');
  await page.select('#ctl-universe','night');
  await page.$eval('#count',e=>{e.value=60;e.dispatchEvent(new Event('change'))});
  assert.equal(await txt('#population'),'60');
  await click('#panel-fold');await snap('night');
  await click('#map-btn');await click('[data-zone="bamboo"] rect');
  assert.ok((await txt('#station')).includes('60 只'));
  await click('#inspect');await sleep(1000);await snap('crowd');
  await click('#watch');await snap('follow');
  await click('#who');await page.type('#blob-card input','小圆');
  await click('#rename');await sleep(500);
  assert.ok((await txt('#who')).includes('小圆'));
  await click('#clean');await click('#restore-ui');
  await click('#back-work');await sleep(1500);
  await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
  await click('#enter-space');await sleep(1800);
  await snap('mobile');await click('#map-btn');await snap('phone-map');await click('#atlas-close');await click('#gold');await snap('phone');
  assert.equal(await page.$eval('#joy',el=>el.hidden),false);
  assert.deepEqual(errors,[]);
  }
  }
}finally{await browser.close()}
