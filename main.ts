namespace SpriteKind {
    export const Boss = SpriteKind.create()
    export const Treasure = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Treasure, function (sprite, otherSprite) {
    game.showLongText("You restored all 4 family values!", DialogLayout.Center)
    game.showLongText("The Family Core is stable again.", DialogLayout.Center)
    game.over(true, effects.confetti)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    game.showLongText("Trap 3: Ratio Reactor (Teamwork)", DialogLayout.Center)
    a = game.askForNumber("Sector A (2/5 of 12)?")
    b = game.askForNumber("Sector B (3/5 of 12)?")
    if (a == 4.8 && b == 7.2) {
        game.showLongText("Power balanced! Teamwork restored.", DialogLayout.Center)
        otherSprite.destroy()
        game.showLongText("Next: Go to coordinate (12,6).", DialogLayout.Center)
    } else {
        game.showLongText("Incorrect ratio.", DialogLayout.Center)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    game.showLongText("Trap 1: Distortion Gate (Responsibility)", DialogLayout.Center)
    game.showLongText("Original: (4, -2). Glitch: +3 to x, -1 to y.", DialogLayout.Center)
    xAns = game.askForNumber("Corrected X?")
    yAns = game.askForNumber("Corrected Y?")
    if (xAns == 7 && yAns == -3) {
        game.showLongText("Gate stabilized! Responsibility restored.", DialogLayout.Center)
        otherSprite.destroy()
        game.showLongText("Next: Go to coordinate (6,4).", DialogLayout.Center)
    } else {
        game.showLongText("Incorrect. Try again.", DialogLayout.Center)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.showLongText("Trap 2: Algebra Firewall (Innovation)", DialogLayout.Center)
    ans = game.askForNumber("Solve 3x - 7 = 11")
    if (ans == 6) {
        game.showLongText("Firewall unlocked! Innovation restored.", DialogLayout.Center)
        otherSprite.destroy()
        game.showLongText("Next: Go to coordinate (9,5).", DialogLayout.Center)
    } else {
        game.showLongText("Wrong answer.", DialogLayout.Center)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Boss, function (sprite, otherSprite) {
    game.showLongText("Trap 4: Gravity Well (Respect)", DialogLayout.Center)
    ans2 = game.askForNumber("Gravity: -9, Jump: +12. Net movement?")
    if (ans2 == 3) {
        game.showLongText("Gravity escaped! Respect restored.", DialogLayout.Center)
        otherSprite.destroy()
        game.showLongText("Final: Go to coordinate (14,7).", DialogLayout.Center)
    } else {
        game.showLongText("Incorrect.", DialogLayout.Center)
    }
})
let py = 0
let px = 0
let ans2 = 0
let ans = 0
let yAns = 0
let xAns = 0
let b = 0
let a = 0
// STORY INTRO
game.showLongText("AI City is glitching. The Family Core is broken.", DialogLayout.Center)
game.showLongText("Each trap represents a family value: Responsibility, Innovation, Teamwork, Respect.", DialogLayout.Center)
game.showLongText("Follow the coordinates to reach each trap.", DialogLayout.Center)
// PLAYER SETUP
let player2 = sprites.create(img`
    . . . . . . 
    . 2 2 2 2 . 
    . 2 . . 2 . 
    . 2 2 2 2 . 
    . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(player2)
scene.cameraFollowSprite(player2)
// SIMPLE TILEMAP
tiles.setTilemap(tilemap`level1`)
tiles.placeOnTile(player2, tiles.getTileLocation(1, 8))
// ===============================
// TRAP 1 — DISTORTION GATE
// ===============================
game.showLongText("Go to coordinate (3,6) to reach Trap 1.", DialogLayout.Center)
let gate = sprites.create(img`
    . . 5 5 5 . . 
    . 5 . . . 5 . 
    5 . 5 5 5 . 5 
    5 . . . . . 5 
    . 5 . . . 5 . 
    . . 5 5 5 . . 
    `, SpriteKind.Food)
tiles.placeOnTile(gate, tiles.getTileLocation(3, 6))
// ===============================
// TRAP 2 — ALGEBRA FIREWALL
// ===============================
let firewall = sprites.create(img`
    f f f f f f 
    f . . . . f 
    f . f f . f 
    f . f f . f 
    f . . . . f 
    f f f f f f 
    `, SpriteKind.Enemy)
tiles.placeOnTile(firewall, tiles.getTileLocation(6, 4))
// ===============================
// TRAP 3 — RATIO REACTOR
// ===============================
let reactor = sprites.create(img`
    . 8 8 8 . 
    8 . . . 8 
    8 . 8 . 8 
    8 . . . 8 
    . 8 8 8 . 
    `, SpriteKind.Projectile)
tiles.placeOnTile(reactor, tiles.getTileLocation(9, 5))
// ===============================
// TRAP 4 — GRAVITY WELL
// ===============================
let gravity = sprites.create(img`
    . . 9 9 9 . . 
    . 9 . . . 9 . 
    9 . 9 9 9 . 9 
    9 . . . . . 9 
    . 9 . . . 9 . 
    . . 9 9 9 . . 
    `, SpriteKind.Boss)
tiles.placeOnTile(gravity, tiles.getTileLocation(12, 6))
// ===============================
// FINAL TREASURE
// ===============================
let treasure = sprites.create(img`
    . f f f f . 
    f . 2 2 . f 
    f 2 2 2 2 f 
    f . 2 2 . f 
    . f f f f . 
    `, SpriteKind.Treasure)
tiles.placeOnTile(treasure, tiles.getTileLocation(14, 7))
// LIVE COORDINATE DISPLAY
game.onUpdate(function () {
    px = Math.round(player2.x)
    py = Math.round(player2.y)
    screen.print("X:" + px + "  Y:" + py, 2, 2)
})
