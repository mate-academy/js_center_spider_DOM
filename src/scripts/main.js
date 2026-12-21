'use strict';

const spider = document.querySelector('.spider');
const wall = document.querySelector('.wall');
const horizontalMargin = (wall.clientWidth - spider.clientWidth) / 2;
const verticalMargin = (wall.clientHeight - spider.clientHeight) / 2;

spider.style.left = `${horizontalMargin}px`;
spider.style.top = `${verticalMargin}px`;
