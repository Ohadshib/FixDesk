type User={id:string;email:string;app_metadata?:Record<string,unknown>};
export type Session={access_token:string;user:User};
const env=(import.meta as ImportMeta & {env:Record<string,string>}).env;
const url=env.VITE_SUPABASE_URL,key=env.VITE_SUPABASE_PUBLISHABLE_KEY;
export async function request<T>(path:string,token?:string,method='GET',body?:unknown,prefer?:string):Promise<T>{
 if(!url||!key)throw Error('החיבור למסד הנתונים אינו מוגדר');
 const res=await fetch(url+path,{method,headers:{apikey:key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{})});
 const raw=await res.text();const data=raw?JSON.parse(raw):null;
 if(!res.ok)throw Error(res.status===401?'יש להתחבר מחדש.':'הפעולה לא הצליחה. בדקו את הפרטים ונסו שוב.');
 return data as T;
}
export const login=(email:string,password:string)=>request<Session>('/auth/v1/token?grant_type=password',undefined,'POST',{email,password});
export const signup=(email:string,password:string)=>request<unknown>('/auth/v1/signup',undefined,'POST',{email,password});
export type TicketRow={id:string;customer_id:string;category:string;description:string;status:string;created_at:string};
export const listTickets=(s:Session)=>request<TicketRow[]>('/rest/v1/tickets?select=id,customer_id,category,description,status,created_at&order=created_at.desc',s.access_token);
