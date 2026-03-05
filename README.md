```mermaid
classDiagram
    class IGame {
        <<interface>>
        +rules: GameRules
        +name: string
        +getComponents(): IGameComponent[]
        +canStart(players): object
        +makeTurn(player, actionIndex): void
        +checkWinner(): Player
        +isGameOver(): boolean
    }

    class IGameComponent {
        <<interface>>
        +name: string
        +type: string
    }

    class IGameAction {
        <<interface>>
        +name: string
        +execute(player): void
    }

    class Player {
        +name: string
        -_knowsRules: boolean
        +knowsRules: boolean
        +learnRules(): void
    }

    class BaseBoardGame {
        <<abstract>>
        #_players: Player[]
        #_currentPlayerIndex: number
        #_winner: Player
        #_isStarted: boolean
        +setPlayers(players): void
        +start(players): void
        +declareWinner(player): void
        +getCurrentPlayer(): Player
        +makeTurn(player, actionIndex): void
        #handleTurnChanged(player): void
        #handleStart(players): void
        #handleWinnerDeclared(winner): void
    }

    class BaseWordGuessingGame {
        <<abstract>>
        #scores: Map~Player, number~
        #winScore: number
        +recordGuess(player, guessed): void
        +getScore(player): number
    }

    class MonopolyGame {
        -positions: Map
        -money: Map
        -properties: Map
        +movePlayer(player): void
        +buyProperty(player): void
        +sellProperty(player): void
        +getPosition(player): number
        +getMoney(player): number
    }

    class MafiaGame {
        -roles: Map
        -alive: Set
        -phase: string
        +killPlayer(victim): void
        +checkPlayer(target): void
        +setPhase(phase): void
        +getAlivePlayers(): Player[]
        +getRole(player): string
    }

    class AliasGame
    class CheckersGame {
        -captured: Map
        +getCaptured(player): number
    }

    class GameBoard {
        +type: "board"
    }
    class Dice {
        +type: "dice"
    }
    class Piece {
        +type: "piece"
    }
    class Cards {
        +type: "cards"
    }

    class GameRules {
        <<interface>>
        +gameName: string
        +requiredComponents: IGameComponent[]
        +minPlayers: number
        +maxPlayers: number
        +availableActions: IGameAction[]
    }

    class MovePieceAction {
        +name: string
        +execute(player): void
    }
    class BuySellAction {
        +name: string
        -action: string
        +execute(player): void
    }
    class PerformTaskAction {
        +name: string
        +description: string
        +execute(player): void
    }

    class GameEventEmitter {
        +on(event, listener): this
        +off(event, listener): this
        +emit(event, data): void
    }

    IGame <|.. BaseBoardGame
    BaseBoardGame <|-- MonopolyGame
    BaseBoardGame <|-- MafiaGame
    BaseBoardGame <|-- CheckersGame
    BaseBoardGame <|-- BaseWordGuessingGame
    BaseWordGuessingGame <|-- AliasGame

    IGameComponent <|.. GameBoard
    IGameComponent <|.. Dice
    IGameComponent <|.. Piece
    IGameComponent <|.. Cards

    IGameAction <|.. MovePieceAction
    IGameAction <|.. BuySellAction
    IGameAction <|.. PerformTaskAction

    IGame --> GameRules : uses
    IGame --> IGameComponent : aggregates
    GameRules --> IGameAction : has
    GameRules --> IGameComponent : requires
    BaseBoardGame --> Player : manages
    IGameAction --> Player : acts on
```