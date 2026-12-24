// Extracts the pure engine from ../index.html and tests it. Run: node tests/test.js
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const match=html.match(/\/\/PURE_START([\s\S]*?)\/\/PURE_END/);
assert(match,'PURE markers not found in index.html');
const api=(function(){return eval(match[1]+'\n;({'+'channelMetrics,funnelTotals,checklistProgress,addDaysISO,timeline,slugify,buildUtm,validateChannel,bestChannel'+'})'.replace(/'/g,''))})();
const {channelMetrics,funnelTotals,checklistProgress,addDaysISO,timeline,slugify,buildUtm,validateChannel,bestChannel}=api;
let n=0; const ok=(c,msg)=>{assert(c,msg);n++};
const cm=channelMetrics({visitors:10000,signupRate:10,activationRate:50,paidRate:20,cost:1000},25);
ok(cm.signups===1000&&cm.activated===500&&cm.paying===100,'funnel steps compound')
ok(cm.cac===1&&cm.revenue===2500,'CAC and revenue')
ok(Math.abs(cm.visitorToPaying-1)<1e-9,'visitor-to-paying rate')
const t=funnelTotals([{visitors:1000,signupRate:10,activationRate:50,paidRate:10,cost:50},{visitors:1000,signupRate:20,activationRate:50,paidRate:10,cost:50}],10);
ok(t.visitors===2000&&t.signups===300&&t.paying===15,'totals across channels')
ok(Math.abs(t.signupRate-15)<1e-9,'blended signup rate')
ok(funnelTotals([],10).signups===0,'empty funnel is zero, not NaN')
ok(checklistProgress([{done:true},{done:false},{done:true}]).pct===67,'checklist percent')
ok(checklistProgress([]).pct===0,'empty checklist guarded')
ok(addDaysISO('2026-01-31',1)==='2026-02-01','date rollover across month')
ok(addDaysISO('2026-03-01',-1)==='2026-02-28','negative offset')
const tl=timeline('2026-06-15',[{label:'after',offset:7},{label:'before',offset:-7}]);ok(tl[0].label==='before'&&tl[0].date==='2026-06-08','timeline sorted + dated')
ok(slugify('Product Hunt! 2026')==='product-hunt-2026','slugify cleans values')
ok(buildUtm({url:'example.com/launch',source:'Product Hunt',medium:'Launch',campaign:'Waitlist V1'})==='https://example.com/launch?utm_source=product-hunt&utm_medium=launch&utm_campaign=waitlist-v1','UTM built + slugified')
ok(buildUtm({url:'https://x.io/?a=1',source:'ads'})==='https://x.io/?a=1&utm_source=ads','UTM appends with & when query exists')
ok(buildUtm({url:'',source:'ads'})==='','empty URL stays empty')
ok(validateChannel({name:'X',visitors:10,signupRate:10,activationRate:10,paidRate:10,cost:0}).length===0,'valid channel passes')
ok(validateChannel({name:'',visitors:-1,signupRate:200,activationRate:-5,paidRate:10,cost:-1}).length>=5,'invalid channel flagged')
ok(bestChannel([{name:'a',visitors:100,signupRate:10,activationRate:10,paidRate:10,cost:0},{name:'b',visitors:10000,signupRate:10,activationRate:10,paidRate:10,cost:0}]).name==='b','best channel by paying customers')
console.log(`✓ ${n} assertions passed for launch-steroid`);
