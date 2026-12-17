import { topics } from "./data.js";
import { getFocusGroups } from "./focusMap.js";
import { getStudyGuide } from "./studyGuides.js";

const norm = s => s.toLowerCase().replace(/\s+/g, "");
const entries = [];
function add(topic, group, item, title, fields) {
  const id = item?.id || group?.id || topic.id;
  entries.push({id, topicId:topic.id, groupId:group?.id, itemId:item?.id,
    title, path: item ? group.label : group ? topic.label : "专题",
    name:norm(title), text:norm(fields.join(" "))});
}
for (const t of topics) {
  add(t,null,null,t.fullTitle,[t.id,t.label,t.branchLabel,t.route,t.tip,...t.keywords]);
  for (const g of getFocusGroups(t.id)) {
    add(t,g,null,g.label,[g.title,g.cue]);
    for (const i of g.items) {
      const card = getStudyGuide(g,i.id);
      add(t,g,i,i.label,[i.detail,card.summary,card.hook,card.example,card.trap,card.caseStudy?.source.label]);
    }
  }
}
export function findCards(query) {
  const q = norm(query);
  if (!q) return [];
  const rank = e => e.name === q || e.id === q ? 0 : e.name.startsWith(q) ? 1 : e.name.includes(q) ? 2 : 3;
  return entries.filter(e => rank(e)<3 || e.text.includes(q)).sort((a,b)=>rank(a)-rank(b));
}
export const lookupCard = id => entries.find(e => e.id === id);
