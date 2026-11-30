'use strict';

const wall = document.querySelector('.wall');
const spider = document.querySelector('.spider');
const spiderHeight = spider.clientHeight / 2;
const spiderWidth = spider.clientWidth / 2;
const spiderPositionTop = wall.clientHeight / 2 - spiderHeight;
const spiderPositionLeft = wall.clientWidth / 2 - spiderWidth;

wall.style.position = 'relative';
spider.style.position = 'absolute';
spider.style.top = `${spiderPositionTop}px`;
spider.style.left = `${spiderPositionLeft}px`;
