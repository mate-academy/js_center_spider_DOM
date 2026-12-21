'use strict';

const spider = document.querySelector('.spider');
const wall = document.querySelector('.wall');
const horizontalMargin = (wall.clientWidth - spider.offsetWidth) / 2;
const verticalMargin = (wall.clientHeight - spider.offsetHeight) / 2;

spider.style.left = `${horizontalMargin}px`;
spider.style.top = `${verticalMargin}px`;
