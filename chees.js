   const board = document.getElementById('chessboard');
        const playerScoreEl = document.getElementById('playerScore');
        const aiScoreEl = document.getElementById('aiScore');

        const pieces = {
            'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚', 'p': '♟',
            'R': '♖', 'N': '♘', 'B': '♗', 'Q': '♕', 'K': '♔', 'P': '♙'
        };

        let initialBoard = [
            ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
            ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
            ['', '', '', '', '', '', '', ''],
            ['', '', '', '', '', '', '', ''],
            ['', '', '', '', '', '', '', ''],
            ['', '', '', '', '', '', '', ''],
            ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
            ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
        ];

        let playerScore = 0;
        let aiScore = 0;

        function createBoard() {
            board.innerHTML = '';
            for (let i = 0; i < 8; i++) {
                for (let j = 0; j < 8; j++) {
                    const square = document.createElement('div');
                    square.classList.add('square');
                    square.classList.add((i + j) % 2 === 0 ? 'white' : 'black');
                    square.dataset.row = i;
                    square.dataset.col = j;
                    square.innerHTML = pieces[initialBoard[i][j]] || '';
                    square.addEventListener('click', handleClick);
                    board.appendChild(square);
                }
            }
        }

        let selectedSquare = null;
        let playerTurn = true;

        function handleClick(e) {
            if (!playerTurn) return;
            const row = parseInt(e.target.dataset.row);
            const col = parseInt(e.target.dataset.col);
            if (selectedSquare) {
                // Check if capturing piece
                if (initialBoard[row][col] && initialBoard[row][col] === initialBoard[row][col].toLowerCase()) {
                    playerScore++;
                    playerScoreEl.textContent = playerScore;
                }

                initialBoard[row][col] = initialBoard[selectedSquare.row][selectedSquare.col];
                initialBoard[selectedSquare.row][selectedSquare.col] = '';
                selectedSquare = null;
                createBoard();
                playerTurn = false;
                setTimeout(aiMove, 500);
            } else {
                if (initialBoard[row][col] !== '' && initialBoard[row][col] === initialBoard[row][col].toUpperCase()) {
                    selectedSquare = { row, col };
                    e.target.classList.add('highlight');
                }
            }
        }

        function aiMove() {
            let moves = [];
            for (let i = 0; i < 8; i++) {
                for (let j = 0; j < 8; j++) {
                    if (initialBoard[i][j] && initialBoard[i][j] === initialBoard[i][j].toLowerCase()) {
                        const directions = [[1, 0], [0, 1], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
                        directions.forEach(d => {
                            const ni = i + d[0];
                            const nj = j + d[1];
                            if (ni >= 0 && ni < 8 && nj >= 0 && nj < 8 && (!initialBoard[ni][nj] || initialBoard[ni][nj] === initialBoard[ni][nj].toUpperCase())) {
                                moves.push({ from: [i, j], to: [ni, nj] });
                            }
                        });
                    }
                }
            }
            if (moves.length === 0) return;
            const move = moves[Math.floor(Math.random() * moves.length)];
            const [fromRow, fromCol] = move.from;
            const [toRow, toCol] = move.to;

            // Check if capturing player piece
            if (initialBoard[toRow][toCol] && initialBoard[toRow][toCol] === initialBoard[toRow][toCol].toUpperCase()) {
                aiScore++;
                aiScoreEl.textContent = aiScore;
            }

            initialBoard[toRow][toCol] = initialBoard[fromRow][fromCol];
            initialBoard[fromRow][fromCol] = '';
            createBoard();
            playerTurn = true;
        }

        createBoard();