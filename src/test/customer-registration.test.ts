import {describe,it,expect} from 'vitest';
import {registrationMetadata,needsEmailConfirmation} from '@/lib/customer-registration';
describe('Customer registration',()=>{
 it('registers without profile details when the customer leaves the option off',()=>{expect(registrationMetadata(false,'Hidden name')).toEqual({});});
 it('includes only the optional display name when profile is requested',()=>{expect(registrationMetadata(true,' Ana ')).toEqual({display_name:'Ana'});});
 it('requires email confirmation rather than assuming a successful signup is signed in',()=>{expect(needsEmailConfirmation(null)).toBe(true);expect(needsEmailConfirmation({user:{id:'customer'}})).toBe(false);});
});
