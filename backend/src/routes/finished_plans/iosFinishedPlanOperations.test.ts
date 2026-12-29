import assert from "node:assert/strict";
import test from "node:test";
import crypto from "node:crypto";
import { finishedPlanPayloadHash, submitFinishedPlanIdempotently, validateFinishedPlanSubmitInput } from "./iosFinishedPlanOperations";
import { saveFinishedPlanInTransaction } from "../../helpers/finished-plans/createFinishedPlanDb";
import { RecoverySigner } from "../iosRecovery";
import { ATTACHMENT_LAYER } from "../arcgis/iosArcgisPhotoProvider";
const principal = { subject:"synthetic",regio_id:"TEST",is_admin:false }, signer=new RecoverySigner("synthetic-key");
function input() { return validateFinishedPlanSubmitInput({operation_key:crypto.randomUUID(),package_hash:"a".repeat(64),package_payload:{duration:13},plan:{id:7,points:[{id:11,omschrijving:"original",comment:"note",order:1,spoed:1,attachments:[]}],pathData:[]}})!; }
function fixture(input: boolean | { fail?: boolean; hasFinishedAt?: boolean; status?: string; planRegion?: string | null } = false) {
 const options=typeof input === "boolean" ? {fail:input} : input;
 const fail=options.fail === true, hasFinishedAt=options.hasFinishedAt === true;
 const initialStatus=options.status ?? "prepared";
 const planRegion=options.planRegion === undefined ? "TEST" : options.planRegion;
 let status=initialStatus, rows:any[]=[],paths:any[]=[],attachments:any[]=[],writes=0;
 const commands:string[]=[];
 const pointInserts:Record<string,unknown>[]=[];
 const points=new Map<number,Record<string,unknown>>([[11,{omschrijving:"original"}]]);
 let planPointIDs=[11],nextPointID=21;
 const description=(id:number)=>points.get(id)?.omschrijving;
 const query=async(sql:string,p:any[]=[])=>{
  commands.push(sql); assert(!/ios_finished|flightplan_claim/.test(sql));
  if(sql.includes("SELECT id, regio_id"))return{rows:[{id:7,regio_id:"TEST",user_id:"desktop-owner",status,points:[...planPointIDs]}],rowCount:1};
  if(sql.includes("SELECT regio_id FROM lis.flightPlans"))return{rows:[{regio_id:planRegion}],rowCount:1};
  if(sql.includes("INSERT INTO lis.points")){
   const columns=sql.match(/\(([^)]+)\)/)![1].split(",").map(column=>column.trim());
   const values=Object.fromEntries(columns.map((column,index)=>[column,p[index]]));
   pointInserts.push(values);
   const id=nextPointID++;points.set(id,values);
   return{rows:[{id}],rowCount:1};
  }
  if(sql.includes("UPDATE lis.points SET omschrijving"))points.set(p[2],{...points.get(p[2]),omschrijving:p[0]});
  if(sql.includes("UPDATE lis.flightplans SET points"))planPointIDs=[...p[0]];
  if(sql.includes("SELECT f.point_id, f.point_order"))return{rows:rows.map(r=>({point_id:r.point_id,point_order:r.point_order,omschrijving:description(r.point_id)})),rowCount:rows.length};
  if(sql.includes("SELECT f.*"))return{rows:rows.map(r=>({...r,omschrijving:description(r.point_id)})),rowCount:rows.length};
  if(sql.includes("SELECT path, flighttime"))return{rows:paths,rowCount:paths.length};
  if(sql.includes("information_schema.columns"))return{rows:[{exists:hasFinishedAt}],rowCount:1};
  if(sql.includes("SELECT id, url, point_id"))return{rows:attachments,rowCount:attachments.length};
  if(sql.includes("INSERT INTO lis.attachments")){attachments.push({id:55,url:p[0],point_id:p[1],attachmentid:p[2],taken_at:p[3],location:p[4]});return{rows:[{id:55}],rowCount:1};}
  if(sql.includes("SELECT point_id FROM"))return{rows,rowCount:rows.length};
  if(sql.includes("SELECT planid FROM"))return{rows:paths,rowCount:paths.length};
  if(sql.includes("SELECT MAX(point_order)"))return{rows:[{max_order:0}],rowCount:1};
  if(sql.includes("SELECT 1 FROM lis.points"))return{rows:[{}],rowCount:1};
  if(sql.includes("UPDATE lis.flightplans SET status"))status="finished";
  if(sql.includes("INSERT INTO lis.finished_plans_path"))paths.push({path:p[0],flighttime:p[2]});
  if(sql.includes("INSERT INTO lis.finished_plans (")) { if(fail)throw Error("synthetic"); writes++; rows.push({point_id:p[0],point_order:p[2],attachments_id:p[3],pointcomment:p[4],status:p[5],spoed:p[6],emailadres:p[7],finished_at:p[8]}); }
  if(sql==="ROLLBACK"){status=initialStatus;rows=[];paths=[];attachments=[];planPointIDs=[11];points.clear();points.set(11,{omschrijving:"original"});}
  return{rows:[],rowCount:1};
 };
 return{db:{connect:async()=>({query,release(){}})} as any,commands,pointInserts,writes:()=>writes,rows:()=>rows,pointCount:()=>points.size,planPointIDs:()=>planPointIDs,status:()=>status};
}
test("direct commit then lost-response projection verification without duplicate rows",async()=>{
 const f=fixture(),i=input();
 const first=await submitFinishedPlanIdempotently(i,principal,f.db,false,signer);
 assert.equal(first.kind,"confirmed"); if(first.kind==="confirmed")assert.equal(first.receipt.provenance,"direct_commit");
 const read=await submitFinishedPlanIdempotently(i,principal,f.db,true,signer);
 assert.equal(read.kind,"confirmed");if(read.kind==="confirmed")assert.equal(read.receipt.provenance,"state_verified");
 assert.equal(f.writes(),1);
 const conflict=input();conflict.plan.points[0].comment="other";
 assert.equal((await submitFinishedPlanIdempotently(conflict,principal,f.db,false,signer)).kind,"conflict");assert.equal(f.writes(),1);
 f.rows().push({...f.rows()[0]});assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,true,signer)).kind,"conflict");
});
for (const status of ["prepared", "in-progress", "pre-prepared", "cancelled", "unknown"]) {
 test(`completion and recovery accept a non-finished ${status} plan`,async()=>{
  const direct=fixture({status}),i=input();
  assert.equal((await submitFinishedPlanIdempotently(i,principal,direct.db,false,signer)).kind,"confirmed");
  assert.equal(direct.writes(),1);
  assert(direct.commands.some(sql=>sql.includes("FOR UPDATE")));
  assert.equal((await submitFinishedPlanIdempotently(i,principal,direct.db,true,signer)).kind,"confirmed");
  assert.equal(direct.writes(),1);

  const recovery=fixture({status});
  assert.equal((await submitFinishedPlanIdempotently(i,principal,recovery.db,true,signer)).kind,"recovery_eligible");
  assert.equal(recovery.writes(),0);
  assert.equal((await submitFinishedPlanIdempotently(i,principal,recovery.db,false,signer)).kind,"confirmed");
  assert.equal(recovery.writes(),1);
 });
}
test("iOS omits finished_at only when the existing schema lacks it and no timestamp was supplied",async()=>{
 const missing=fixture({hasFinishedAt:false});
 assert.equal((await submitFinishedPlanIdempotently(input(),principal,missing.db,false,signer)).kind,"confirmed");
 assert(missing.commands.some(command=>command.includes("information_schema.columns")));
 assert(missing.commands.some(command=>command.includes("INSERT INTO lis.finished_plans (")&&!command.includes("finished_at")));

 const present=fixture({hasFinishedAt:true});
 assert.equal((await submitFinishedPlanIdempotently(input(),principal,present.db,false,signer)).kind,"confirmed");
 assert(present.commands.some(command=>command.includes("INSERT INTO lis.finished_plans (")&&command.includes("finished_at")));
});
test("a supplied timestamp rejects before mutations when finished_at is unavailable",async()=>{
 const ios=fixture({hasFinishedAt:false}), timestamped=input();
 timestamped.plan.points[0].finishedAt=1791880000000;
 await assert.rejects(()=>submitFinishedPlanIdempotently(timestamped,principal,ios.db,false,signer), { code:"FINISHED_AT_STORAGE_UNAVAILABLE" });
 assert(ios.commands.some(command=>command.includes("information_schema.columns")));
 assert(!ios.commands.some(command=>command.includes("INSERT INTO lis.finished_plans (")));

 const desktop=fixture({hasFinishedAt:false}), client=await desktop.db.connect();
 await saveFinishedPlanInTransaction(client, {
   id: 7, user_id: 1, pathData: [], points: [{id:11, omschrijving:"original", comment:"note", order:1, spoed:1, attachments:[]}]
 });
 assert(desktop.commands.some(command=>command.includes("information_schema.columns")));
 assert(desktop.commands.some(command=>command.includes("INSERT INTO lis.finished_plans (")&&!command.includes("finished_at")));
});
test("membership, region, invalid IDs and rollback are guarded",async()=>{
 const f=fixture(),i=input();i.plan.points[0].id=12;
 assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,false,signer)).kind,"conflict");
 assert.equal((await submitFinishedPlanIdempotently(input(),{...principal,regio_id:"OTHER"},f.db,false,signer)).kind,"forbidden");
 const broken=fixture(true);await assert.rejects(()=>submitFinishedPlanIdempotently(input(),principal,broken.db,false,signer));assert(broken.commands.includes("ROLLBACK"));
 const bad=input();bad.plan.points[0].id=-1;assert.equal(validateFinishedPlanSubmitInput(bad),null);
 assert.equal((await submitFinishedPlanIdempotently(input(),principal,fixture().db,true,signer)).kind,"recovery_eligible");
});
function mixedInput() {
 const i=input();
 i.plan.points.push(
  {id:-42,omschrijving:"field-created first",comment:"new",order:2,spoed:0,attachments:[],latitude:52.1,longitude:4.9},
  {id:-43,omschrijving:"field-created second",comment:"new",order:3,spoed:0,attachments:[],latitude:52.2,longitude:4.8}
 );
 return i;
}
for (const [label,flags,expected] of [
 ["omitted",{},[0,0]],
 ["null",{vertrouwelijk:null,herhalen:null},[0,0]],
 ["zero",{vertrouwelijk:0,herhalen:0},[0,0]],
 ["one",{vertrouwelijk:1,herhalen:1},[1,1]],
 ["mixed zero/one",{vertrouwelijk:0,herhalen:1},[0,1]],
 ["mixed one/zero",{vertrouwelijk:1,herhalen:0},[1,0]],
] as const) {
 test(`new-point INSERT uses numeric flags for ${label} values`,async()=>{
  const f=fixture(),i=mixedInput();
  Object.assign(i.plan.points[1],flags);
  const frozen=JSON.stringify(i);
  assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,false,signer)).kind,"confirmed");
  assert.equal(f.pointInserts.length,2);
  assert.deepEqual([f.pointInserts[0].vertrouwelijk,f.pointInserts[0].herhalen],expected);
  assert.deepEqual([f.pointInserts[1].vertrouwelijk,f.pointInserts[1].herhalen],[0,0]);
  assert.equal(JSON.stringify(i),frozen,"database defaults must not mutate the frozen request");
 });
}
test("shared Desktop writer preserves explicit numeric new-point flags",async()=>{
 const f=fixture(),client=await f.db.connect(),i=mixedInput();
 Object.assign(i.plan.points[1],{vertrouwelijk:1,herhalen:0});
 Object.assign(i.plan.points[2],{vertrouwelijk:0,herhalen:1});
 await saveFinishedPlanInTransaction(client,{...i.plan,user_id:"desktop-owner"});
 assert.deepEqual(f.pointInserts.map(p=>[p.vertrouwelijk,p.herhalen]),[[1,0],[0,1]]);
});
test("a mixed package maps two new points and reconciles a lost response without duplicate inserts",async()=>{
 const f=fixture({hasFinishedAt:false}),i=mixedInput();
 const result=await submitFinishedPlanIdempotently(i,principal,f.db,false,signer);
 assert.equal(result.kind,"confirmed");
 if(result.kind==="confirmed"){
  assert.equal(result.receipt.provenance,"direct_commit");
  assert.deepEqual(result.receipt.point_id_map,{"-42":21,"-43":22});
 }
 assert.deepEqual(f.planPointIDs(),[11,21,22]);
 assert(f.pointInserts.every(point=>point.user_id==="desktop-owner"));
 const read=await submitFinishedPlanIdempotently(i,principal,f.db,true,signer);
 assert.equal(read.kind,"confirmed");
 if(read.kind==="confirmed"){
  assert.equal(read.receipt.provenance,"state_verified");
  assert.deepEqual(read.receipt.point_id_map,{"-42":21,"-43":22});
 }
 assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,false,signer)).kind,"confirmed");
 assert.equal(f.pointInserts.length,2);
 assert.equal(f.writes(),3);
 const mismatch=mixedInput();mismatch.plan.points[1].omschrijving="different point";
 assert.equal((await submitFinishedPlanIdempotently(mismatch,principal,f.db,true,signer)).kind,"conflict");
 // Even a matching finished projection cannot confirm different plan members.
 f.planPointIDs()[1]=99;
 assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,true,signer)).kind,"conflict");
 assert.equal(f.pointInserts.length,2);
 assert.equal(f.writes(),3);
});
test("new-point submissions still require the original positive plan members before writing",async()=>{
 const f=fixture(),i=mixedInput();i.plan.points[0].id=12;
 assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,false,signer)).kind,"conflict");
 assert.equal(f.pointInserts.length,0);assert.equal(f.writes(),0);
 assert.deepEqual(f.planPointIDs(),[11]);
});
test("a failure after new-point inserts rolls back the complete plan transaction",async()=>{
 const f=fixture(true);
 await assert.rejects(()=>submitFinishedPlanIdempotently(mixedInput(),principal,f.db,false,signer),/synthetic/);
 assert.equal(f.pointInserts.length,2,"failure must occur after both new-point inserts");
 assert(f.commands.includes("ROLLBACK"));assert(!f.commands.includes("COMMIT"));
 assert.equal(f.pointCount(),1);assert.deepEqual(f.planPointIDs(),[11]);
 assert.equal(f.status(),"prepared");assert.deepEqual(f.rows(),[]);
});
test("recovery eligibility is advisory and exact orphan photo registrations require review",async()=>{
 const f=fixture(),i=input(),url=ATTACHMENT_LAYER+"/31/attachments/87";
 const context=signer.sign("photo",principal.subject,{operation_key:crypto.randomUUID(),package_hash:i.package_hash,plan_id:7,owner_point_id:11,feature_object_id:31,attachment_id:87,url,attachment_sha256:"c".repeat(64),mime_type:"image/png",byte_count:10});
 i.plan.points[0].attachments=[{url,objectId:31,taken_at:1791880000000,recovery_context:context} as any];
 assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,true,signer)).kind,"recovery_eligible");
 const client=await f.db.connect();
 const original=client.query;
 client.query=async(sql:string,p:any[]=[])=>sql.includes("SELECT url, attachmentid FROM lis.attachments")?{rows:[{url,attachmentid:31}],rowCount:1}:original(sql,p);
 const db={connect:async()=>client} as any;
 assert.equal((await submitFinishedPlanIdempotently(i,principal,db,true,signer)).kind,"conflict");
});
test("full payload hash stable; richer package not persisted",()=>{
 const i=input(),before=finishedPlanPayloadHash(i);i.package_payload={duration:14};assert.notEqual(finishedPlanPayloadHash(i),before);
});
test("verified photo maps feature ID, clean URL, owner and integer milliseconds into existing attachments",async()=>{
 const f=fixture(),i=input(),url=ATTACHMENT_LAYER+"/31/attachments/87";
 const context=signer.sign("photo",principal.subject,{operation_key:crypto.randomUUID(),package_hash:i.package_hash,plan_id:7,owner_point_id:11,feature_object_id:31,attachment_id:87,url,attachment_sha256:"c".repeat(64),mime_type:"image/png",byte_count:10});
 i.plan.points[0].attachments=[{url,objectId:31,taken_at:1791880000000,lat:52,long:4,recovery_context:context} as any];
 assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,false,signer)).kind,"confirmed");
 assert.equal((await submitFinishedPlanIdempotently(i,principal,f.db,true,signer)).kind,"confirmed");
 const wrong={...i,plan:{...i.plan,points:[{...i.plan.points[0],attachments:[{...i.plan.points[0].attachments![0],objectId:87}]}]}};
 assert.equal((await submitFinishedPlanIdempotently(wrong,principal,f.db,false,signer)).kind,"conflict");
});
test("actual backend canonical hashes match Swift/Node numeric and Unicode fixtures",()=>{
 const one={package_hash:"A".repeat(64),plan:{id:7,points:[],pathData:[]},package_payload:{z:-0,a:1e-7,b:1e21,text:"é😀\n",nested:{"😀":1,"\ue000":2,"10":3,"2":4},nil:null}};
 assert.equal(finishedPlanPayloadHash(one as any),"46b89926d9e9540fddb43f8db1ce147342ab12bbb13f43f886029149292f8998");
 const two={package_hash:"b".repeat(64),plan:{id:9007199254740991,points:[{id:900,comment:'regel\n"quote"',spoed:1}]},package_payload:{date:1791880000000.125,path:[52.123456789,4.12],flags:[true,false,null]}};
 assert.equal(finishedPlanPayloadHash(two as any),"1bf55101932400a6bc4ccbba51d84f175c4532e5f8df7a6e73287a656054c824");
});
test("concurrent submissions serialize on the existing plan row lock",async()=>{
 const f=fixture();let tail=Promise.resolve();
 const db:any={connect:async()=>{
  const client=await f.db.connect();let unlock:(()=>void)|undefined;
  return {query:async(sql:string,p:any[])=>{
    if(sql.includes("FOR UPDATE")){const previous=tail;tail=new Promise<void>(resolve=>{unlock=resolve;});await previous;}
    const result=await client.query(sql,p);
    if(sql==="COMMIT"||sql==="ROLLBACK")unlock?.();
    return result;
  },release(){unlock?.();}};
 }};
 const i=input();const results=await Promise.all([submitFinishedPlanIdempotently(i,principal,db,false,signer),submitFinishedPlanIdempotently(i,principal,db,false,signer)]);
 assert(results.every(r=>r.kind==="confirmed"));assert.equal(f.writes(),1);
});
test("new field points take the flight's region, never the request's",async()=>{
 const f=fixture({planRegion:"RWS A"}),i=mixedInput();
 Object.assign(i.plan.points[1],{regio_id:"RWS B"});
 assert.equal((await submitFinishedPlanIdempotently(i,{...principal,is_admin:true},f.db,false,signer)).kind,"confirmed");
 assert.deepEqual(f.pointInserts.map(p=>p.regio_id),["RWS A","RWS A"]);
});
test("the Desktop writer also uses the flight's region",async()=>{
 const f=fixture({planRegion:"RWS A"}),client=await f.db.connect(),i=mixedInput();
 await saveFinishedPlanInTransaction(client,{...i.plan,user_id:"desktop-owner"});
 assert.deepEqual(f.pointInserts.map(p=>p.regio_id),["RWS A","RWS A"]);
});
test("new points are refused before any write when the flight has no region",async()=>{
 for(const planRegion of [null,"  "]){
  const f=fixture({planRegion}),client=await f.db.connect(),i=mixedInput();
  await assert.rejects(()=>saveFinishedPlanInTransaction(client,{...i.plan,user_id:"desktop-owner"}),{code:"PLAN_REGION_MISSING"});
  assert(!f.commands.some(sql=>/^\s*(INSERT|UPDATE|DELETE)/.test(sql)),"nothing may be written");
 }
});
test("a flight without a region can still finish when it has no new points",async()=>{
 const f=fixture({planRegion:null}),client=await f.db.connect();
 await saveFinishedPlanInTransaction(client,{...input().plan,user_id:"desktop-owner"});
 assert.equal(f.writes(),1);
});
