const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {parseMeasurement, resolveSize, readDraft} = require('../assets/shop-order.js');
const catalogWindow = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../assets/shop-catalog.js'),'utf8'),{window:catalogWindow});
const products = Object.fromEntries(catalogWindow.VARGI_SHOP.map(product => [product.id, product]));
const preorder = {id:'warmup-suit',preorder:true,sizeKind:'clothing'};
const stock = {id:'shirt-classic',sizeKind:'clothing',stock:{M:2}};
const cap = {id:'cap',preorder:true,sizeKind:'cap'};

test('preorder proceeds with measurements alone, with size or with explicit help', () => {
  assert.equal(resolveSize(preorder,'',false,[180,100,null,null]),'Подобрать по указанным меркам');
  assert.equal(resolveSize(preorder,' M ',false,[]),'M');
  assert.equal(resolveSize(preorder,'',true,[]),'Нужна помощь с размером');
  assert.equal(resolveSize(preorder,'',false,[null,NaN]),'');
});
test('measurement fallback does not bypass stock sizes or cap requirements', () => {
  assert.equal(resolveSize(stock,'',false,[180]),'');
  assert.equal(resolveSize(cap,'',false,[58]),'');
  assert.equal(resolveSize(stock,'M',false,[]),'M');
  assert.equal(resolveSize(cap,'58',false,[]),'58');
});
test('Russian decimal comma and decimal point retain the same measurement', () => {
  for (const [value,expected] of [['180',180],['100,5',100.5],['100.5',100.5],[' 84 ',84],['1',1],['300',300]]) assert.equal(parseMeasurement(value),expected);
  assert.equal(parseMeasurement(''),null);
  assert.equal(parseMeasurement('  '),null);
  for (const value of ['0','301','-1','100,55','1e2','180 см','Infinity','100..5','<script>']) assert.ok(Number.isNaN(parseMeasurement(value)),value);
});
const now=Date.parse('2026-10-21T18:00:00Z');
const line={product:'warmup-suit',size:'M',quantity:'2',help:false,measurements:['180','100,5','','']};
const encoded=items=>JSON.stringify({version:1,updatedAt:now,items});
test('draft restores choices, multiple rows and raw decimal input without contacts', () => {
  assert.deepEqual(readDraft(encoded([line,{...line,help:true}]),[preorder],now),[line,{...line,help:true}]);
  const result=readDraft(encoded([{...line,email:'not-persisted',name:'not-persisted'}]),[preorder],now);
  assert.deepEqual(Object.keys(result[0]).sort(),['help','measurements','product','quantity','size']);
});
test('draft rejects corruption, future/expired timestamps, unknown versions and excessive rows', () => {
  for (const raw of [null,'broken','{}',JSON.stringify({version:2,updatedAt:now,items:[line]}),encoded([]),encoded(Array(11).fill(line))]) assert.equal(readDraft(raw,[preorder],now),null);
  assert.equal(readDraft(encoded([line]),[preorder],now+86400001),null);
  assert.equal(readDraft(encoded([line]),[preorder],now-1),null);
  assert.equal(readDraft(encoded([line]),[stock],now),null);
  assert.deepEqual(readDraft(encoded([line,{product:'removed'}]),[preorder],now),[line]);
});
test('untrusted draft values are bounded and prices are never restored from storage', () => {
  const result=readDraft(encoded([{...line,size:'x'.repeat(300),quantity:'x'.repeat(100),measurements:['x'.repeat(50)],price:1}]),[preorder],now)[0];
  assert.equal(result.size.length,40);assert.equal(result.quantity.length,8);
  assert.deepEqual(result.measurements,['x'.repeat(20),'','','']);
  assert.equal(result.price,undefined);
});
test('controller intercepts submit before native required-field validation and keeps an explicit checkout scroll', () => {
  const js=fs.readFileSync(path.join(__dirname,'../assets/shop-order.js'),'utf8');
  const html=fs.readFileSync(path.join(__dirname,'../shop/order/index.html'),'utf8');
  assert.match(js,/builder\.noValidate = true/);
  assert.doesNotMatch(js,/reportValidity\(/);
  assert.match(js,/event\.preventDefault\(\)/);
  assert.match(js,/checkout\.scrollIntoView/);
  assert.match(js,/sessionStorage\.setItem/);
  assert.match(html,/id="draftStatus"/);
  assert.match(html,/class="field-error error"/);
  assert.equal((html.match(/type="text" class="measurement"/g)||[]).length,4);
});

function checkoutFixture(order = [{product:{...stock,name:'Тестовая футболка',basePrice:1000},size:'M'}]) {
  const source=fs.readFileSync(path.join(__dirname,'../assets/shop-order.js'),'utf8');
  const elements=new Map();
  const get=id=>{
    if(!elements.has(id))elements.set(id,{hidden:false,textContent:'',events:{},srcWrites:[],srcRemovals:0,children:[],
      addEventListener(type,fn){this.events[type]=fn;},replaceChildren(){this.children=[];},appendChild(child){this.children.push(child);},focus(){},scrollIntoView(){},
      set src(value){this._src=value;this.srcWrites.push(value);},get src(){return this._src;},
      removeAttribute(name){if(name==='src'){delete this._src;this.srcRemovals++;}}
    });
    return elements.get(id);
  };
  const rows=order.map(line=>{
    const inputs=Object.entries(line.measurements || {}).map(([measurement,value])=>({dataset:{measurement},value}));
    const fields={'.quantity':{valueAsNumber:1,max:99,validity:{valid:true}},
      '.preorder-measurements':{disabled:!line.measurements,querySelectorAll:()=>inputs},
      '.help-size':{checked:!!line.help}};
    return {line,querySelector:selector=>fields[selector],querySelectorAll:selector=>selector==='.measurement' ? inputs : []};
  });
  let confirmed=true;
  const root={...catalogWindow,confirm:()=>confirmed};
  const builder=get('builder');
  const scope=vm.createContext({URL,window:root,root,document:{getElementById:get,createElement:()=>({})},
    builder,checkout:get('checkout'),items:{replaceChildren(){},querySelector:()=>({focus(){}})},
    lastMessage:'',formBase:'https://forms.yandex.ru/u/6aad189e84227c2dd4dbd7a6',ready:true,
    rows:()=>rows,productFor:row=>row.line.product,quantityFor:()=>1,sizeInputFor:row=>({value:row.line.size || ''}),
    resolveSize,parseMeasurement,money:new Intl.NumberFormat('ru-RU'),rub:n=>n+' ₽',
    clearErrors(){},remember(){},refresh(){},initialItem(){},showError(){throw Error('unexpected validation failure');}
  });
  vm.runInContext(source.slice(source.indexOf('  function measurementsFor('),source.indexOf('  function clearErrors(')),scope);
  vm.runInContext(source.slice(source.indexOf('  function preorderTerms('),source.indexOf('  function stockTotal(')),scope);
  vm.runInContext(source.slice(source.indexOf("  builder.addEventListener('submit'"),source.indexOf('  function initialItem()')),scope);
  const resetStart=source.indexOf("  document.getElementById('resetOrder').addEventListener");
  vm.runInContext(source.slice(resetStart,source.indexOf('\n  ready = true;',resetStart)),scope);
  return {get,submit:()=>builder.events.submit({preventDefault(){}}),edit:()=>get('editOrder').events.click(),
    reset:()=>get('resetOrder').events.click(),confirm:value=>{confirmed=value;}};
}

test('new identical order reloads the form, while revisiting the same checkout preserves it',()=>{
  const f=checkoutFixture();
  f.submit();
  const frame=f.get('orderForm'),firstUrl=frame.src;
  assert.equal(frame.srcWrites.length,1);
  f.edit();f.submit();
  assert.equal(frame.srcWrites.length,1,'editing without changes must preserve entered contacts');
  f.edit();f.reset();
  assert.equal(frame.src,undefined,'a completed form must be unloaded for a new order');
  f.submit();
  assert.equal(frame.srcWrites.length,2,'the identical second order must load a fresh contact form');
  assert.equal(frame.src,firstUrl,'same product content is a valid new order');
});

test('cancelling a new order keeps the existing contact form',()=>{
  const f=checkoutFixture();f.submit();f.edit();f.confirm(false);f.reset();f.submit();
  assert.equal(f.get('orderForm').srcWrites.length,1);
  assert.equal(f.get('orderForm').srcRemovals,0);
});

test('race hat and light training jacket reach the shop form together with measured sizes and the correct total',()=>{
  const hat=products['race-hat'], jacket=products['light-training-jacket'];
  assert.ok(hat?.preorder && !hat.soon);
  assert.ok(jacket?.preorder && !jacket.soon);
  const f=checkoutFixture([{product:hat,size:'57,5'},{product:jacket,measurements:{'рост':'180','обхват груди':'100'}}]);
  f.submit();
  const frame=new URL(f.get('orderForm').src), direct=new URL(f.get('openOrderForm').href);
  const message=direct.searchParams.get('message');
  assert.equal(direct.origin,'https://forms.yandex.ru');
  assert.equal(direct.pathname,'/u/6aad189e84227c2dd4dbd7a6');
  assert.equal(frame.searchParams.get('iframe'),'1');
  assert.equal(frame.searchParams.get('message'),message);
  assert.ok(message.includes(hat.name+' — обхват головы: 57,5 см'));
  assert.ok(message.includes(jacket.name+' — размер: Подобрать по указанным меркам; мерки — рост: 180 см, обхват груди: 100 см'));
  assert.match(message,/1 шт\. × 1450 ₽ = 1450 ₽/);
  assert.match(message,/1 шт\. × 15000 ₽ = 15000 ₽/);
  assert.match(message,/Стоимость товаров: 16450 ₽/);
  assert.equal(products['down-jacket'].basePrice,18000);
});

test('checkout and Yandex Forms show the next batch terms once and only for the applicable items', () => {
  const suit = products['race-suit'];
  const cap = products['cap-classic'];
  const shirt = products['shirt-classic'];
  const {timing, deposit} = catalogWindow.VARGI_SHOP_PREORDER;
  assert.match(timing, /1–2 месяца после набора партии/);
  assert.match(deposit, /50% после подтверждения заказа/);
  assert.match(suit.batchNote, /7–8 заказов на гоночные костюмы/);

  for (const [order, expectedTerms] of [
    [[shirt], []],
    [[cap], [timing, deposit]],
    [[shirt, suit, cap, suit], [timing, suit.batchNote, deposit]],
  ]) {
    const form = checkoutFixture(order.map(product => ({product, size:product.sizeKind === 'cap' ? '58' : 'M'})));
    form.submit();
    const frame = new URL(form.get('orderForm').src);
    const message = new URL(form.get('openOrderForm').href).searchParams.get('message');
    assert.equal(frame.searchParams.get('message'), message);
    assert.equal(form.get('summaryPreorder').hidden, !expectedTerms.length);
    assert.equal(form.get('summaryPreorderTerms').textContent, expectedTerms.join(' '));
    for (const term of [timing, deposit, suit.batchNote]) {
      assert.equal(message.split(term).length - 1, expectedTerms.includes(term) ? 1 : 0);
    }
    const items = form.get('summaryItems').children;
    assert.equal(items.length, order.length);
    items.forEach((item, index) => {
      assert.ok(message.includes(item.textContent));
      assert.equal(item.textContent.includes('Доступен предзаказ.'), Boolean(order[index].preorder));
    });
  }
});
