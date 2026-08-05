/**
 * A programming competition stores participants' scores in the following array.
 * 
 * 
 * Competition Rules
 * Gold Medal : score ≥ 95
 * Silver Medal : score 85–94
 * Bronze Medal : score 75–84
 * No Medal : below 75
 * 
 * 
 * Student Tasks
 * Using a loop, calculate:
 * - Number of Gold Medal winners
 * - Number of Silver Medal winners
 * - Number of Bronze Medal winners
 * - Number of students without medals
 * - Average competition score
 */

import { SocketConnectOpts } from "node:net";

const scores = [
    98, 76, 85, 62, 91,
    73, 88, 59, 100, 81,
    67, 79, 94, 83, 71,
    96, 65, 87, 74, 90
];

let GoldWinner : number = 0 ;
let SilverWinner : number = 0;
let BronzeWinner : number = 0;
let loser : number = 0;
let totalScore : number = 0;
let averageScore : number = 0;

for(let i=0; i < scores.length ; i++){
    const score = scores[i];
    totalScore += score;
    if(score >= 95){
        GoldWinner++;
    }else if(score >= 85 && score <= 94){
        SilverWinner++;
    }else if(score >= 75 && score <= 84){
        BronzeWinner++;
    }else{
        loser++;
    }
}

averageScore = totalScore / scores.length;

console.log("Gold Medal = " + GoldWinner);
console.log("Silver Medal = " + SilverWinner);
console.log("Bronze Medal = " + BronzeWinner);
console.log("the loser = " + loser);