import evaluationVoices from './evaluationVoices2026.json';
// Only explicitly consented Cohort 2 evaluation responses, excluding the test record.
// The JSON file is also consumed by the server-side SEO prerender.
export {evaluationVoices};

export const voicesMetrics={responses:208,rating:'4.72/5',recommend:'98%'};
export const voicePortrait = voice => 'https://bwnwhsvssgponrzvwlpt.supabase.co/storage/v1/object/public/canopy-profile-images/'+voice.avatarPath;
const countryMap={ghana:'Ghana',ghanaian:'Ghana',malawi:'Malawi',malawian:'Malawi',kenya:'Kenya',kenyan:'Kenya',uganda:'Uganda',ugandan:'Uganda',zambia:'Zambia',zambian:'Zambia',rwanda:'Rwanda',rwandan:'Rwanda',nigeria:'Nigeria',nigerian:'Nigeria',tanzania:'Tanzania',tanzanian:'Tanzania',zimbabwe:'Zimbabwe',zimbabwean:'Zimbabwe',gambia:'The Gambia',gambian:'The Gambia','the gambia':'The Gambia',benin:'Benin',beninese:'Benin',morocco:'Morocco',moroccan:'Morocco',somalia:'Somalia',somali:'Somalia',ethiopia:'Ethiopia',ethiopian:'Ethiopia','south africa':'South Africa','south african':'South Africa',botswana:'Botswana',motswana:'Botswana',burundi:'Burundi',burundian:'Burundi',cameroon:'Cameroon',cameroonian:'Cameroon',madagascar:'Madagascar',malagasy:'Madagascar',lesotho:'Lesotho',mosotho:'Lesotho','sierra leone':'Sierra Leone','sierra leonean':'Sierra Leone',sierraleonean:'Sierra Leone',sudan:'Sudan',sudanese:'Sudan'};
export const canonicalCountry=value=>{const key=String(value||'').trim().replace(/\s+/g,' ').toLowerCase();return countryMap[key]||(key?key.replace(/\b\w/g,c=>c.toUpperCase()):'Not specified')};
