import campaign from '@/assets/campaign.asset.json';
import tee from '@/assets/tee.asset.json';
import hoodie from '@/assets/hoodie.asset.json';
import trouser from '@/assets/trouser.asset.json';
import detail from '@/assets/detail.asset.json';
import lifestyle from '@/assets/lifestyle.asset.json';
import flatlay from '@/assets/flatlay.asset.json';
export const images = { campaign: campaign.url, tee: tee.url, hoodie: hoodie.url, trouser: trouser.url, detail: detail.url, lifestyle: lifestyle.url, flatlay: flatlay.url };
export const categories = ['all', 'tees', 'hoodies', 'outerwear', 'bottoms'] as const;
export type Product = { id: string; name: string; category: string; price: number; colors: string[]; sizes: string[]; image: string; badge: string; description: string; material: string };
const rows: [string, string, number, string[], string][] = [
['Essential Heavyweight Tee','tees',48,['Chalk','Black','Stone'],'New'],
['Everyday Boxy Tee','tees',44,['Chalk','Charcoal'],'New'],
['Relaxed Cotton Tee','tees',42,['Chalk','Stone'],''],
['Signature Pocket Tee','tees',52,['Chalk','Black'],'Best seller'],
['Long Sleeve Core Tee','tees',58,['Chalk','Charcoal'],''],
['Core Pullover Hoodie','hoodies',98,['Charcoal','Black'],'Best seller'],
['Heavyweight Zip Hoodie','hoodies',118,['Charcoal','Stone'],'New'],
['Everyday Relaxed Hoodie','hoodies',92,['Charcoal','Black'],''],
['Studio Loopback Hoodie','hoodies',108,['Charcoal','Stone'],''],
['Studio Overshirt','outerwear',128,['Charcoal','Black'],'New'],
['Canvas Utility Jacket','outerwear',168,['Charcoal','Stone'],''],
['Everyday Coach Jacket','outerwear',148,['Black','Charcoal'],''],
['Everyday Relaxed Trouser','bottoms',88,['Black','Charcoal'],'New'],
['Utility Wide-Leg Pant','bottoms',108,['Black','Stone'],'Best seller'],
['Core Cotton Sweatpant','bottoms',82,['Black','Charcoal'],''],
['Relaxed Everyday Short','bottoms',64,['Black','Stone'],''],
];
export const products: Product[] = rows.map(([name,category,price,colors,badge])=>({ id:name.toLowerCase().replaceAll(' ','-'), name, category, price, colors, badge, sizes:['XS','S','M','L','XL','XXL'], image: category==='tees'?images.tee:category==='hoodies'?images.hoodie:category==='bottoms'?images.trouser:images.flatlay, description:`An everyday staple, considered in every detail. The ${name.toLowerCase()} brings a relaxed silhouette, substantial hand feel, and effortless versatility to your daily rotation. Designed to wear well, season after season.`, material: category==='outerwear'?'100% cotton canvas. Structured, durable, and garment washed.':'100% premium cotton. Substantial weight, soft hand feel, and pre-shrunk finish.' }));
export const money = (n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
export type BagItem = { productId:string; color:string; size:string; quantity:number };
export const itemKey = (i:BagItem)=>`${i.productId}/${i.color}/${i.size}`;
export function subtotal(items:BagItem[]) { return items.reduce((sum,i)=>sum+(products.find(p=>p.id===i.productId)?.price??0)*i.quantity,0); }
export function filterProducts(category:string, search:string, size:string, color:string, max:number, sort:string) { const result=products.filter(p=>(category==='all'||p.category===category)&&`${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())&&(!size||p.sizes.includes(size))&&(!color||p.colors.includes(color))&&p.price<=max); return result.sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='newest'?Number(b.badge==='New')-Number(a.badge==='New'):0); }
export function meta(title:string,description:string,image?:string) { return {meta:[{title:`${title} — VANTA`},{name:'description',content:description},{property:'og:title',content:`${title} — VANTA`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},...(image?.startsWith('https://')?[{property:'og:image',content:image},{name:'twitter:image',content:image}]:[])]}; }
