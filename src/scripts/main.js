'use strict';

const wall = document.querySelector('.wall');
const spider = document.querySelector('.spider');

const y = (wall.clientHeight - spider.offsetHeight) / 2;
const x = (wall.clientWidth - spider.offsetWidth) / 2;

spider.style.top = y + 'px';
spider.style.left = x + 'px';
