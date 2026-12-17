import test from "node:test";
import assert from "node:assert/strict";
import { findCards, lookupCard } from "../src/cardSearch.js";
import { topics } from "../src/data.js";
import { getFocusGroups } from "../src/focusMap.js";
test("direct search ranks exact point and group titles and includes case sources",()=>{
  assert.equal(findCards(" 宏观 理论 ")[0].id,"item-02-0-0");
  assert.equal(findCards("理论三层次")[0].groupId,"group-02-0");
  assert.ok(findCards("民主村").some(card=>card.itemId));
  assert.deepEqual(findCards("  "),[]);
  assert.equal(lookupCard("obsolete"),undefined);
});
test("all study destinations resolve in their own topic and group",()=>{
  for(const t of topics) for(const g of getFocusGroups(t.id)){
    for(const entry of [g,...g.items]){
      const card=lookupCard(entry.id);
      assert.equal(card.topicId,t.id);
      assert.equal(card.groupId,g.id);
      assert.ok(findCards(entry.label).includes(card));
    }
  }
});
