export const officialLocator = 'https://baskinrobbinsindia.com/pages/store-locator'
export type Point = {lat:number, lng:number}
export type Outlet = Point & {id:string, name:string, address:string, pin:string, source:string}
const source = 'https://indiarestros.com/r/baskin-robbins-'
export const stores: Outlet[] = [
 {id:'cp',name:'Connaught Place',address:'L-12, Ground Floor, Block L, New Delhi',pin:'110001',lat:28.63508,lng:77.22172,source:source+'new-delhi-sycsd1yb0v'},
 {id:'pandara',name:'Pandara Road Market',address:'Shop 20, near the post office, Pandara Road Market, New Delhi',pin:'110003',lat:28.60796,lng:77.22962,source:source+'new-delhi-vcf2v2rmtq'},
 {id:'saket',name:'Saket',address:'Shop 6, Ground Floor, Anupam Cinema Commercial Complex, Saket, New Delhi',pin:'110017',lat:28.52376,lng:77.20715,source:source+'delhi-15cj1mpkpv'},
 {id:'kalkaji',name:'Kalkaji',address:'B-35A, Ground Floor, Block B, Kalkaji, New Delhi',pin:'110019',lat:28.54278,lng:77.25256,source:source+'delhi-72tg7gkps4'}
]
export function km(a:Point,b:Point){
 const rad=Math.PI/180
 const h=Math.sin((b.lat-a.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lng-a.lng)*rad/2)**2
 return 12742*Math.asin(Math.sqrt(Math.min(1,h)))
}
export function lookup(query:string,origin?:Point){
 const tokens=query.trim().toLowerCase().split(/[\s,]+/).filter(Boolean)
 const rows=stores.filter(s=>tokens.every(t=>
 /^\d+$/.test(t)?s.pin.startsWith(t):[s.id,s.name,s.address,s.id==='cp'?'Rajiv Chowk':''].join(' ').toLowerCase().includes(t)
 )).map(s=>({...s,distanceKm:origin?km(origin,s):null}))
 return origin?rows.sort((a,b)=>(a.distanceKm??0)-(b.distanceKm??0)):rows
}
export const directions=(s:Outlet)=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(s.lat+','+s.lng)
