export const characters = 'abcdefghijklmnopqrstuvwxyz';

export function generateString(length) {
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

export function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {
    return !(x2 > w1 + x1 || x1 > w2 + x2 || y2 > h1 + y1 || y1 > h2 + y2);
}

export function circleIntersect(x1, y1, r1, x2, y2, r2) {
    let squareDistance = (x1-x2)**2 + (y1-y2)**2;
    return squareDistance <= (r1 + r2) ** 2;
}

export function timeToString(time) {
    let mm = Math.floor((time / 60000));
    let ss = Math.floor((time % 60000) / 1000);
    let ms = Math.floor((time % 1000) / 10);

    return `${mm.toString().padStart(2,"0")}:${ss.toString().padStart(2,"0")}:${ms.toString().padStart(2,"0")}`;
}