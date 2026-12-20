import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { workflowView } from '../src/utils/workflowView.ts';
const input = [
 {id:'1', name:'Zulu', status:'active',updatedAt:new Date('2026-01-01')},
 {id:'2', name:'Alpha', status:'error',updatedAt:new Date('2026-02-01')},
 {id:'3', name:'Beta', status:'active',updatedAt:new Date('2026-03-01')},
];
const ids = result => result.paginatedWorkflows.map(w=>w.id);
test('date sorting is newest first when descending, oldest when ascending',()=> {
 assert.deepEqual(ids(workflowView(input,'','all','updatedAt','desc',1)),['3','2','1']);
 assert.deepEqual(ids(workflowView(input,'','all','updatedAt','asc',1)),['1','2','3']);
});
test('name sort, whitespace tolerant search and status filtering',()=> {
 assert.deepEqual(ids(workflowView(input,'','all','name','asc',1)),['2','3','1']);
 assert.deepEqual(ids(workflowView(input,' BETA ','active','name','asc',1)),['3']);
 assert.deepEqual(ids(workflowView(input,'Beta','error','name','asc',1)),[]);
});
test('page clamps after filters or deletion and reports empty result',()=> {
 assert.equal(workflowView(input,'','all','name','asc',99,2).page,2);
 assert.deepEqual(ids(workflowView(input,'','all','name','asc',99,2)),['1']);
 const empty=workflowView(input,'none','all','name','asc',3);
 assert.equal(empty.page,1); assert.equal(empty.totalMatches,0); assert.equal(empty.totalPages,0);
});
test('filter source declares names and empty result feedback (static, not DOM)',()=> {
 const controls=readFileSync(new URL('../src/components/workflows/WorkflowControls.tsx',import.meta.url),'utf8');
 const recent=readFileSync(new URL('../src/components/workflows/RecentWorkflows.tsx',import.meta.url),'utf8');
 for(const name of ['Search workflows','Filter workflows by status','Sort workflows by','Sort order:']) assert.ok(controls.includes(name));
 assert.ok(recent.includes('role="status"')); assert.ok(recent.includes('Clear filters'));
});
