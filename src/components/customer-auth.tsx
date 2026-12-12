import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import type {User} from '@supabase/supabase-js';
import {useQueryClient} from '@tanstack/react-query';
import {useRouter} from '@tanstack/react-router';
import {supabase} from '@/integrations/supabase/client';
const AuthContext=createContext<{user:User|null;ready:boolean}>({user:null,ready:false});
export function CustomerAuth({children}:{children:ReactNode}){
 const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const queryClient=useQueryClient();const router=useRouter();
 useEffect(()=>{
  let active=true;let transitioned=false;
  const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
   if(!active)return;
   if(event==='INITIAL_SESSION'){setUser(session?.user??null);setReady(true);return;}
   if(event!=='SIGNED_IN'&&event!=='SIGNED_OUT'&&event!=='USER_UPDATED')return;
   transitioned=true;setUser(session?.user??null);setReady(true);
   queueMicrotask(()=>{if(!active)return;void router.invalidate();if(event!=='SIGNED_OUT')void queryClient.invalidateQueries();});
  });
  void supabase.auth.getUser().then(({data})=>{if(active&&!transitioned){setUser(data.user);setReady(true);}}).catch(()=>{if(active)setReady(true);});
  return()=>{active=false;subscription.unsubscribe();};
 },[queryClient,router]);
 return <AuthContext.Provider value={{user,ready}}>{children}</AuthContext.Provider>;
}
export function useCustomerAuth(){return useContext(AuthContext);}
