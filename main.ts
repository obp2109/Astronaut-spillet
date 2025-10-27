info.onScore(30, function () {
    Fart = 175
})
info.onScore(10, function () {
    Fart = 100
})
info.onScore(50, function () {
    Fart = 300
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    sprites.destroy(otherSprite)
})
info.onScore(20, function () {
    Fart = 150
})
info.onScore(40, function () {
    Fart = 200
})
info.onScore(5, function () {
    Fart = 60
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    scene.cameraShake(4, 500)
    sprite.startEffect(effects.fire, 200)
    info.changeLifeBy(-1)
    otherSprite.destroy(effects.disintegrate)
})
let projectile: Sprite = null
let Astronaut: Sprite = null
let Fart = 0
game.splash("Velkommen rejsende")
game.splash("Du skal redde dine venner")
game.splash("UNDGÅ METEORER!!")
let asteroids = [
sprites.space.spaceSmallAsteroid1,
sprites.space.spaceSmallAsteroid0,
sprites.space.spaceAsteroid0,
sprites.space.spaceAsteroid1,
sprites.space.spaceAsteroid4,
sprites.space.spaceAsteroid3
]
let ship = sprites.create(img`
    .......fc.......
    ......f22c......
    .....f2222c.....
    .....f222b9c....
    ....f222b999c.ff
    ....f222199bcfff
    ....f22211b42f2f
    ....f22211244c2f
    ....f22291224ccf
    ..fff2229b224ccf
    .fc2f22222222cf.
    fcccfc2222222f..
    f22fff4222222f..
    fffff44c22222f..
    ffff4422c222c...
    fffc4222c222c...
    .ff22222c22cc...
    ..f2222cc22ccc..
    ..f222fcc2244cc.
    ..f22f.fcc2244cc
    ..fcc..fc2f2244c
    .......f22cffffc
    .......f2c......
    .......ff.......
    `, SpriteKind.Player)
ship.setStayInScreen(true)
ship.bottom = 120
controller.moveSprite(ship, 100, 100)
Fart = 30
info.setLife(3)
info.setScore(0)
effects.starField.startScreenEffect()
game.onUpdateInterval(1500, function () {
    Astronaut = sprites.create(img`
        . . . . f f f f f f . . . . . . 
        . . . f 1 1 1 1 1 1 f f . . . . 
        . . f 1 f f f f f 1 1 1 f . . . 
        . f 1 f 1 1 1 1 1 f 1 1 f . . . 
        . f 1 f 1 9 9 9 1 1 f 1 b f . . 
        . f 1 f 1 6 6 9 9 1 f 1 b f . . 
        . f 1 f 1 1 1 1 1 f 1 1 b f . . 
        . . f 1 f f f f f 1 1 b f . . . 
        . . f 1 1 1 1 1 1 1 b b f . . . 
        . . f f f f 1 1 1 f f f f . . . 
        . f 1 1 2 2 1 1 1 1 1 1 1 f . . 
        . f b f 1 1 1 1 1 1 1 f b f . . 
        . . f f 1 1 1 f 1 1 1 f f . . . 
        . . . f b 1 b f b 1 b f . . . . 
        . . . f 1 1 1 f 1 1 1 f . . . . 
        . . . f e e e f e e e f . . . . 
        `, SpriteKind.Food)
    Astronaut.setVelocity(0, 50)
    Astronaut.setPosition(randint(10, 110), 0)
})
game.onUpdateInterval(500, function () {
    projectile = sprites.createProjectileFromSide(asteroids[randint(0, asteroids.length - 1)], 0, Fart)
    projectile.setKind(SpriteKind.Enemy)
    projectile.x = randint(10, 150)
})
