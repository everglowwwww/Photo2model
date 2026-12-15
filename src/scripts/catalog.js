'use strict';
window.P2M_DATA = {
  finishes: [
    { id: 'bare', label: '塑料素组', description: '保留塑料与树脂的本色，观察模型的形体。' },
    { id: 'primed', label: '底漆制作中', description: '统一灰色底漆，呈现制作过程中的状态。' },
    { id: 'painted', label: '干净上色', description: '完成涂装，保留干净利落的模型表面。' },
    { id: 'weathered', label: '旧化成品', description: '加入克制的磨损与尘土，留下时间的痕迹。' },
  ],
  presentations: [
    { id: 'diorama', label: '摄影棚地台', description: '主体与微缩地景共同组成一块完整地台。' },
    { id: 'studio', label: '摄影棚单体', description: '用安静的摄影棚背景，集中呈现主体。' },
    { id: 'workbench', label: '模型工作台', description: '将完成的模型放回制作它的工作桌。' },
    { id: 'box', label: '模型盒同框', description: '模型与依据主体创作的概念包装盒一同展示。' },
  ],
  cases: [
    { id: 'ruins', title: '街角遗迹', subtitle: '建筑残片与装甲车辆', source: 'assets/photos/ruins-original.png', outputs: { 'weathered:diorama': 'assets/photos/ruins-weathered-diorama.png', 'bare:diorama': 'assets/photos/ruins-bare-diorama.png', 'weathered:studio': 'assets/photos/ruins-weathered-studio.png', 'painted:diorama': 'assets/photos/ruins-painted-diorama.png', 'weathered:workbench': 'assets/photos/ruins-weathered-workbench.png', 'primed:diorama': 'assets/photos/ruins-primed-diorama.png', 'weathered:box': 'assets/photos/ruins-weathered-box.png' } },
    { id: 'crossroads', title: '旧日路口', subtitle: '路标下的车辆与人物', source: 'assets/photos/crossroads-original.png', outputs: { 'weathered:diorama': 'assets/photos/crossroads-weathered.png' } },
  ],
  initialCollection: [
    { id:'sample-001', title:'旧日路口', source:'assets/photos/crossroads-original.png', image:'assets/photos/crossroads-weathered.png', caseId:'crossroads', finish:'weathered', presentation:'diorama', sample:true },
    { id:'sample-002', title:'街角遗迹', source:'assets/photos/ruins-original.png', image:'assets/photos/ruins-weathered-diorama.png', caseId:'ruins', finish:'weathered', presentation:'diorama', sample:true },
    { id:'sample-003', title:'微缩地台', source:null, image:'assets/photos/archive-diorama.png', caseId:null, finish:'weathered', presentation:'diorama', sample:true },
  ],
};
