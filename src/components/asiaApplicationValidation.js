// Deterministic syntax validation only. No fetch, DNS lookup, OTP or provider allow-list.
// Accept conventional personal/work addresses and international domain names in punycode.
const LOCAL=/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const LABEL=/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
const TLD=/^(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9](?:[A-Za-z0-9-]{0,57}[A-Za-z0-9])?)$/i;
export function validAsiaApplicationEmail(value){
 const email=String(value??'').trim();
 if(email.length<3||email.length>254)return false;
 const parts=email.split('@');if(parts.length!==2)return false;
 const [local,domain]=parts;if(local.length>64||!LOCAL.test(local))return false;
 const labels=domain.split('.');
 return labels.length>=2&&labels.every(label=>LABEL.test(label))&&TLD.test(labels.at(-1));
}
