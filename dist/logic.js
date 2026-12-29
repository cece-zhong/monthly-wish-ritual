import {gifts} from './gifts.js?v=10';

export const STORAGE_KEY = 'my-wishlist-requests-v1';
export const START_YEAR = 2026;
export const START_MONTH = 11;
const zone = 'Asia/Shanghai';
const zonedParts = date => Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,x.value]));
export function shanghaiDate(date = new Date()) { const p=zonedParts(date); return {year:Number(p.year),month:Number(p.month),day:Number(p.day),hour:Number(p.hour),minute:Number(p.minute),key:`${p.year}-${p.month}`}; }
export function monthIndex(date = new Date()) {const p=shanghaiDate(date);return (p.year-START_YEAR)*12+p.month-START_MONTH;}
export function giftMonth(index) {if(index<0||index>=gifts.length)return null;return new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:zone}).format(new Date(Date.UTC(START_YEAR,START_MONTH-1+index,1,4)));}
export function nextOpening(date = new Date()) {const p=shanghaiDate(date);return new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:zone}).format(new Date(Date.UTC(p.year,p.month,1,4)));}
export function requestEligibility(giftId, records, date = new Date()) {
  const giftIndex=gifts.findIndex(g=>g.id===giftId),p=shanghaiDate(date),index=monthIndex(date);
  if(giftIndex<0)return {allowed:false,reason:'This gift is not in the wishlist.'};
  if(records.some(r=>r.giftId===giftId))return {allowed:false,reason:'This gift has already been requested.'};
  if(index<0)return {allowed:false,reason:'The first gift unlocks on November 1, 2026.'};
  if(giftIndex>index)return {allowed:false,reason:`This gift unlocks on ${giftMonth(giftIndex)} and remains available afterward.`};
  if(records.some(r=>r.month===p.key))return {allowed:false,reason:`You have already requested one gift this month. You can request another on ${nextOpening(date)}.`};
  return {allowed:true,reason:'Available now. You can request one gift per calendar month.'};
}
export function submitRequest(giftId, records, date = new Date()) {const eligibility=requestEligibility(giftId,records,date);if(!eligibility.allowed)return {ok:false,reason:eligibility.reason,records};const month=shanghaiDate(date).key;return {ok:true,records:[...records,{giftId,month,requestedAt:date.toISOString(),status:'Requested',receivedAt:null}]};}
