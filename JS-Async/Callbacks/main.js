// console.log('before');

// setTimeout(() => {
//     console.log('timeout 1');
// }, 2000);

// setTimeout(() => {
//     console.log('timeout 2');
// }, 1000);

// console.log('after');

// const logger = ({name, age}) => {
//     console.log(`Hello ${name}! Your age is ${age}.`);
// }

// const timeoutId = setTimeout(logger, 2000, {name: 'Kate', age: 30});
// clearTimeout(timeoutId);

// console.log('before');

// setInterval(logger, 2000, {name: 'Kate', age: 30});

// console.log('after');

// const intervalId = setInterval(logger, 1500, {name: 'Kate', age: 30});
// setTimeout(() => {
//     clearInterval(intervalId);
// }, 5000);

// const intervalArr = [];

// function foo1 () {
//     const intervalId = setInterval(() => {
//         console.log('lalala');
//     }, 1000);

//     intervalArr.push(intervalId);
// };

// function foo2 () {
//     const intervalId = setInterval(() => {
//         console.log('atata');
//     }, 2000);

//     intervalArr.push(intervalId);
// };

// function foo3 () {
//     const intervalId = setInterval(() => {
//         console.log('nenei');
//     }, 3000);

//     intervalArr.push(intervalId);
// };

// foo1();
// foo2();
// foo3();

// setTimeout(() => {
//     intervalArr.forEach(itemId => {
//         clearInterval(itemId);
//     })
// }, 10000);

// Task Hide notification
// const notification = document.querySelector('.js-alert');
// let timeoutId = null;
// notification.addEventListener('click', onNotificationClick);
// showNotification();

// function showNotification() {
//     notification.classList.add('is-visible');
//     timeoutId = setTimeout(() => {
//         console.log('Hide');
//         hideNotification();
//     }, 3000);
// }

// function onNotificationClick() {
//     hideNotification();
//     clearInterval(timeoutId);
// }

// function hideNotification() {
//     notification.classList.remove('is-visible');
// }

//Task Timer

const startBtn = document.querySelector('button[data-action-start]');
const stopBtn = document.querySelector('button[data-action-stop]');
const clockface = document.querySelector('.clockface');

class Timer {
    constructor() {
        this.isActive = false;
    }
    start() {
        if(this.isActive) {
            return;
        }
        const startTimer = Date.now(); // отримуємо к-сть мілісекунд під час натискання на кнопку Старт
        this.isActive = true;
        setInterval(() => {
            const currentTime = Data.now();
        }, 1000)
    }
}

const timer = new Timer();
console.log(timer);

startBtn.addEventListener('click', timer.start);
