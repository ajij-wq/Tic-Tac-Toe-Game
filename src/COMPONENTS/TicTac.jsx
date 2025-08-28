// import React, { useState } from 'react'
// import "./TicTac.css"
// import Circle  from "./ASSESTS/Circle.jpg"
// import Cross from "./ASSESTS/Cross1.jpg"


// let data = ["","","","","","","","",""];

// let TicTacToe = ()=>{

//   let [count,setCount] = useState(0);
//   let [lock,setLock]= useState(false);

//   const toggle =(e,num)=>{
//     if(lock){
//       return 0;
//     }
//     if(count%2===0){
//       e.target.innerHTML= `<img src='${Cross}'>`;
//       data[num]="x";
//       setCount(++count);
//     }else{
//       e.target.innerHTML= `<img src='${Circle}'>`;
//       data[num]="o";
//       setCount(++count);
//     }
//   }

// }

// const TicTac = () => {
//   return (
//     <div className='container'>
//       <h1 className='title'> TIC TAC TOE GAME</h1>
//        <div className='board'>
//         <div className='row1'>
//            <div className='boxes' onClick={(e)=>{toggle(e,0)}}></div>
//            <div className='boxes' onClick={(e)=>{toggle(e,1)}}></div>
//            <div className='boxes' onClick={(e)=>{toggle(e,2)}}></div>
//           </div>
//           <div className='row2'>
//            <div className='boxes' onClick={(e)=>{toggle(e,3)}}></div>
//            <div className='boxes' onClick={(e)=>{toggle(e,4)}}></div>
//            <div className='boxes' onClick={(e)=>{toggle(e,5)}}></div>
//           </div>
//           <div className='row3'>
//            <div className='boxes' onClick={(e)=>{toggle(e,6)}}></div>
//            <div className='boxes' onClick={(e)=>{toggle(e,7)}}></div>
//            <div className='boxes' onClick={(e)=>{toggle(e,8)}}></div>
//           </div>

//        </div>

//        <button className='reset'>Reset</button>


//     </div>
//   )
// }

// export default TicTac


import React, { useState } from 'react';
import "./TicTac.css";
import Circle from "./ASSESTS/Circle.jpg";
import Cross from "./ASSESTS/Cross1.jpg";

const TicTac = () => {
  const [board, setBoard] = useState(Array(9).fill("")); // 9 empty cells
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);

  const toggle = (num) => {
    if (lock || board[num] !== "") return;

    const newBoard = [...board];
    newBoard[num] = count % 2 === 0 ? "x" : "o";
    setBoard(newBoard);
    setCount(count + 1);

    checkWin(newBoard);
  };

  const checkWin = (board) => {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6], // diagonals
    ];

    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setLock(true);
        alert(`${board[a] === "x" ? "Cross" : "Circle"} wins!`);
      }
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setCount(0);
    setLock(false);
  };

  return (
    <div className='container'>
      <h1 className='title'> TIC TAC TOE GAME</h1>
      <div className='board'>
        {[0, 1, 2].map((row) => (
          <div key={row} className={`row${row + 1}`}>
            {[0, 1, 2].map((col) => {
              const index = row * 3 + col;
              return (
                <div
                  key={index}
                  className="boxes"
                  onClick={() => toggle(index)}
                >
                  {board[index] === "x" && <img src={Cross} alt="X" />}
                  {board[index] === "o" && <img src={Circle} alt="O" />}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <button className='reset' onClick={resetGame}>Reset</button>
    </div>
  );
};

export default TicTac;
