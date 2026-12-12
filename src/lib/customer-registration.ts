export function registrationMetadata(withProfile:boolean,displayName:string){
 return withProfile?{display_name:displayName.trim()}:{};
}
export function needsEmailConfirmation(session:unknown){return session===null;}
