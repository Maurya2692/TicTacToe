import { TextField } from '@mui/material';
import React, { useState } from 'react';

export default function Tictactoe() {
    const [board, setBoard] = useState([
        [null, null, null],
        [null, null, null],
        [null, null, null]
    ]);

    const [name, setName] = useState("")

    const[name1, setName1] = useState('')

    const[player1Symbol,setPlayer1Symbol] = useState('X')

    const[player2Symbol,setPlayer2Symbol]= useState('O')

    const [gameStarted, setGameStarted] = useState(false)

    const [next, setNext] = useState(0);

    const [winner, setWinner] = useState('');

    const handleClick = (x, y) => {
        let arr = board
        arr[x][y] = next % 2 == 0 ? player1Symbol:player2Symbol
        setBoard(arr)
        setNext(next + 1)
        console.log(next, arr[0][0] == arr[1][1] && arr[1][1] == arr[2][2])

        if (arr[0][0] == arr[0][1] && arr[0][1] == arr[0][2]) {
            setWinner(arr[0][0])
        }
        else if (arr[1][0] == arr[1][1] && arr[1][1] == arr[1][2]) {
            setWinner(arr[1][0])
        }
        else if (arr[2][0] == arr[2][1] && arr[2][1] == arr[2][2]) {
            setWinner(arr[2][0])
        }
        else if (arr[0][0] == arr[1][0] && arr[1][0] == arr[2][0]) {
            setWinner(arr[0][0])
        }
        else if (arr[0][1] == arr[1][1] && arr[1][1] == arr[2][1]) {

            setWinner(arr[0][1])
        }
        else if (arr[0][2] == arr[1][2] && arr[1][2] == arr[2][2]) {
            setWinner(arr[0][2])
        }
        else if (arr[0][0] == arr[1][1] && arr[1][1] == arr[2][2]) {

            setWinner(arr[0][0])
        }
        else if (arr[0][2] == arr[1][1] && arr[1][1] == arr[2][0]) {
            setWinner(arr[0][2])
        }
        else if (next === 8) {
            setWinner("Its a draw")
        }
    }
    const startGame = () => {
        if (name.trim() && name1.trim() !== "") {
            setGameStarted(true)
        } else {
            alert("Please Enter your name to start the game.")
        }
    }
    const handleNameChange = (e) => {
        setName(e.target.value)
    }

    const handleNameChange2 =(e) =>{
        setName1(e.target.value)
    }

    const handleReset = () => {
        setBoard([
        [null, null, null],
        [null, null, null],
        [null, null, null]
    ])
    setNext(0);
    setWinner('')
    }

    if (!gameStarted) {
        return (<div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}><h4 style={{fontFamily:'cursive'}}>Welcome to game</h4> 
        <TextField label="Enter your name player 1" onChange={handleNameChange} />
        <select onChange={(e)=>{
            setPlayer1Symbol(e.target.value);
            setPlayer2Symbol(e.target.value==='X'?'O':'X')
        }}>
            <option>X</option>
            <option>O</option>
        </select>
        <TextField label="Enter your name player 2" onChange={handleNameChange2} />
            <button onClick={startGame}>Start Game</button>
        </div>
        )
    }
    return (
        <div>
            <h1 style={{ textAlign: 'center', fontFamily: 'cursive' }}>Tic Tac Toe</h1>
            {board.map((val, x) => {
                return (<div style={{ display: 'flex', border: '1px solid black', height: '100px', width: '300px' }}>
                    {val.map((val1, y) => {
                        return (<div onClick={() => handleClick(x, y)} style={{ display: 'flex', border: '1px solid black', height: '100px', width: '200px', flexDirection: "column" }}>
                            {val1 ? val1 : ""}
                        </div>)
                    })}
                </div>)
            })}
            {
                winner && winner.length > 0 && (<div>
                    Result:{winner}
                </div>)
            }<br />
            <button onClick={handleReset}>Reset</button>

        </div>)
}

