import { WebSocket } from "ws";

export class Game {
    public player1: WebSocket;
    public player2: WebSocket;
    private board: string[][];
    private moves: string[];
    private currentPlayer: WebSocket;
    private winner: string | null;


    constructor(player1: WebSocket, player2: WebSocket) {
        this.player1 = player1;
        this.player2 = player2;

        //2D board
        this.board = [
            ["", "", ""],
            ["", "", ""],
            ["", "", ""]
        ]

        this.moves = [];
        this.currentPlayer = player1; // X starts
        this.winner = null;

        this.sendToBoth({
            type: "START",
            board: this.board,
            player: "X",
            message: "Game started X goes first"
        });

    }

    makeMove(socket: WebSocket, move: { row: number, col: number }) {
        const { row, col } = move;

        if (this.winner) return;
        if (socket !== this.currentPlayer) return;
        if (row < 0 || row > 2 || col < 0 || col > 2) return;
        if (this.board[row][col] !== "") return;

        const symbol = socket === this.player1 ? "X" : "O";

        //apply the move
        this.board[row][col] = symbol;
        this.moves.push(`${symbol}: ${row}, ${col}`)

        //check winner
        if (this.checkWinner(symbol)) {
            this.winner = symbol;
            this.sendToBoth({
                type: "GAME_OVER",
                winner: symbol,
                board: this.board
            });
            return;
        }

        //check draw 
        if (this.isDraw()) {
            this.winner = "draw";
            this.sendToBoth({
                type: "GAME_OVER",
                winner: "draw",
                board: this.board
            });
            return;
        }

        //switch turn
        this.currentPlayer = socket === this.player1 ? this.player2 : this.player1;

        this.sendToBoth({
            type: "MOVE_MADE",
            board: this.board,
            lastMove: { row, col, symbol },
            nextPlayer: this.currentPlayer === this.player1 ? "X" : "O"
        });
    }


    private checkWinner(symbol: string): boolean {
        const b = this.board;

        //Rows
        for (let r = 0; r < 3; r++) {
            if (b[r][0] === symbol && b[r][1] === symbol && b[r][2]=== symbol)
                return true;
        }
        //Cols
        for (let c = 0; c < 3; c++) {
            if (b[0][c] === symbol && b[1][c] === symbol && b[2][c] === symbol)
                return true;
        }

        //Digonal topleft to bottom right
        if (b[0][0] === symbol && b[1][1] === symbol && b[2][2] === symbol)
            return true;

        //Digonal topright to bottom left
        if (b[0][2] === symbol && b[1][1] === symbol && b[2][0] === symbol)
            return true;

        return false;

    }
    private isDraw(): boolean {
        return this.board.every(row => row.every(cell => cell !== ""));
    }

    private sendToBoth(payload: any) {
        const json = JSON.stringify(payload);
        this.player1.send(json);
        this.player2.send(json);
    }
}