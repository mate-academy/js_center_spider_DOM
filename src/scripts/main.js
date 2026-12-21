'use strict';

const spider = document.querySelector('.spider');
const wall = document.querySelector('.wall');
const spiderSize = spider.getBoundingClientRect();
const wallSize = wall.getBoundingClientRect();
const horizontalMargin = (wallSize.width - spiderSize.width) / 2;
const verticalMargin = (wallSize.height - spiderSize.height) / 2;

spider.style.left = `${horizontalMargin}px`;
spider.style.top = `${verticalMargin}px`;
