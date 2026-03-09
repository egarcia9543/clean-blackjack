# Historias de Usuario — Clean Blackjack

---

## HU-01: Crear una partida

**Como** jugador
**Quiero** crear una nueva partida con un código único
**Para** que otros jugadores puedan unirse a mi mesa

### Criterios de aceptación

**Escenario: Crear partida exitosamente**
- Dado que estoy en la pantalla de inicio
- Cuando elijo "Crear partida"
- Entonces se genera un código único de partida
- Y soy redirigido a la sala de espera como anfitrión
- Y veo el código para compartir con otros jugadores

**Escenario: Partida en espera de jugadores**
- Dado que he creado una partida
- Cuando estoy en la sala de espera
- Entonces veo una lista con los jugadores que se han unido
- Y puedo iniciar la ronda cuando haya al menos un jugador

### Subtareas

- [ ] **domain** — Crear entidad `Session` con código único, lista de jugadores y estado
- [ ] **domain** — Crear entidad `Player` con nombre, balance y estado en la ronda
- [ ] **domain** — Crear value object `SessionStatus` (waiting, in-progress, finished)
- [ ] **domain** — Crear interfaz `SessionRepository` con métodos `save` y `findByCode`
- [ ] **application** — Implementar caso de uso `CreateSessionUseCase`
- [ ] **infrastructure** — Implementar `InMemorySessionRepository`
- [ ] **presentation** — Crear página `home` con botón "Crear partida"
- [ ] **presentation** — Crear página `lobby` que muestre el código y la lista de jugadores
- [ ] **presentation** — Agregar método `createSession` al `GameFacadeService`

---

## HU-02: Unirse a una partida

**Como** jugador
**Quiero** unirme a una partida existente usando un código
**Para** jugar en la misma mesa que otro jugador

### Criterios de aceptación

**Escenario: Unirse con código válido**
- Dado que estoy en la pantalla de inicio
- Cuando ingreso un código de partida válido y elijo "Unirse"
- Entonces soy redirigido a la sala de espera
- Y el anfitrión ve que me uní a la partida

**Escenario: Unirse con código inválido**
- Dado que estoy en la pantalla de inicio
- Cuando ingreso un código de partida que no existe
- Entonces veo un mensaje de error indicando que la partida no fue encontrada
- Y permanezco en la pantalla de inicio

**Escenario: Intentar unirse a una partida en curso**
- Dado que una partida ya comenzó
- Cuando intento unirme con su código
- Entonces veo un mensaje indicando que la partida ya está en curso
- Y no puedo unirme

### Subtareas

- [ ] **domain** — Agregar método `addPlayer` a la entidad `Session`
- [ ] **domain** — Agregar validación: no se puede unir si `SessionStatus` es `in-progress`
- [ ] **application** — Implementar caso de uso `JoinSessionUseCase`
- [ ] **presentation** — Agregar input de código y botón "Unirse" en página `home`
- [ ] **presentation** — Mostrar error cuando el código es inválido o la partida está en curso
- [ ] **presentation** — Redirigir al lobby al unirse exitosamente

---

## HU-03: Ver el estado de la mesa

**Como** jugador
**Quiero** ver las cartas en mesa, mi balance y el de los demás jugadores
**Para** saber en qué situación está cada uno

### Criterios de aceptación

**Escenario: Ver cartas al inicio de la ronda**
- Dado que una ronda ha comenzado
- Entonces veo 2 cartas boca arriba en mi mano con su total de puntos
- Y veo 1 carta boca arriba y 1 carta oculta en la mano del dealer
- Y veo las cartas de los demás jugadores en la mesa

**Escenario: Ver balances en mesa**
- Dado que estoy en la pantalla del juego
- Entonces veo mi balance de fichas disponible
- Y veo el balance de cada jugador en la mesa

### Subtareas

- [ ] **domain** — Agregar propiedad `isHidden` a la entidad `Card`
- [ ] **presentation** — Crear componente `card` que renderice carta visible u oculta
- [ ] **presentation** — Crear componente `hand` que muestre las cartas y el total de puntos
- [ ] **presentation** — Crear componente `player-panel` que muestre nombre y balance
- [ ] **presentation** — Crear página `game` con la distribución visual de la mesa
- [ ] **presentation** — Exponer el estado del juego como Signal en `GameFacadeService`

---

## HU-04: Colocar una apuesta

**Como** jugador
**Quiero** apostar fichas antes de cada ronda
**Para** arriesgar y ganar más fichas

### Criterios de aceptación

**Escenario: Apostar una cantidad válida**
- Dado que estoy en fase de apuesta
- Y tengo un balance de 1000 fichas
- Cuando apuesto 200 fichas
- Entonces veo mi apuesta actual de 200
- Y veo mi balance reducido a 800

**Escenario: Intentar apostar más de lo que tengo**
- Dado que tengo un balance de 100 fichas
- Cuando intento apostar 500 fichas
- Entonces no se registra la apuesta
- Y veo un mensaje de error indicando fondos insuficientes

**Escenario: Intentar apostar 0 fichas**
- Dado que estoy en fase de apuesta
- Cuando intento apostar 0 fichas
- Entonces no puedo confirmar el inicio de la ronda

**Escenario: Todos los jugadores han apostado**
- Dado que hay 3 jugadores en la mesa
- Cuando todos han confirmado su apuesta
- Entonces el dealer reparte las cartas automáticamente

### Subtareas

- [ ] **domain** — Agregar propiedad `currentBet` y `status` al `Player`
- [ ] **domain** — Agregar validación de apuesta en la entidad `Player` (mínimo 1, máximo balance)
- [ ] **domain** — Crear value object `PlayerStatus` (betting, playing, standing, bust, done)
- [ ] **application** — Implementar caso de uso `PlaceBetUseCase`
- [ ] **presentation** — Crear componente `bet-panel` con botones de fichas y confirmación
- [ ] **presentation** — Bloquear confirmación si la apuesta es 0
- [ ] **presentation** — Mostrar error si la apuesta supera el balance

---

## HU-05: Iniciar ronda

**Como** anfitrión
**Quiero** iniciar la ronda una vez todos los jugadores hayan apostado
**Para** que se repartan las cartas y comience el juego

### Criterios de aceptación

**Escenario: Repartir cartas iniciales**
- Dado que todos los jugadores han apostado
- Cuando la ronda comienza
- Entonces cada jugador recibe 2 cartas boca arriba
- Y el dealer recibe 2 cartas: 1 boca arriba y 1 oculta
- Y el turno pasa al primer jugador en la mesa

**Escenario: Blackjack natural al inicio**
- Dado que la ronda acaba de comenzar
- Cuando las 2 cartas de un jugador suman 21
- Entonces ese jugador tiene Blackjack automáticamente
- Y su ronda termina de inmediato
- Y gana 1.5x su apuesta

### Subtareas

- [ ] **domain** — Crear entidad `Deck` con lógica de creación y barajado de 52 cartas
- [ ] **domain** — Crear entidad `Hand` con lógica de cálculo de puntos y detección de Blackjack
- [ ] **domain** — Crear entidad `Game` con mazo, mano del dealer y referencia a los jugadores
- [ ] **domain** — Crear value objects `CardSuit`, `CardRank` y `GameResult`
- [ ] **application** — Implementar caso de uso `StartRoundUseCase`
- [ ] **application** — Detectar Blackjack natural al repartir y marcar al jugador como `done`
- [ ] **presentation** — Mostrar botón "Iniciar ronda" solo para el anfitrión en el lobby
- [ ] **presentation** — Transicionar a la página de juego al iniciar la ronda

---

## HU-06: Pedir carta (Hit)

**Como** jugador
**Quiero** pedir una carta adicional durante mi turno
**Para** acercarme a 21 sin pasarme

### Criterios de aceptación

**Escenario: Pedir carta sin pasarse**
- Dado que es mi turno
- Y mi mano suma 14
- Cuando elijo "Pedir carta"
- Entonces recibo 1 carta adicional
- Y veo el nuevo total de mi mano

**Escenario: Pasarme de 21 (Bust)**
- Dado que es mi turno
- Y mi mano suma 19
- Cuando elijo "Pedir carta" y la nueva carta me lleva a más de 21
- Entonces pierdo la ronda automáticamente
- Y pierdo mi apuesta
- Y veo un mensaje indicando "¡Te pasaste!"
- Y el turno pasa al siguiente jugador

**Escenario: El As se ajusta para evitar Bust**
- Dado que mi mano tiene un As contado como 11
- Cuando recibo una carta que me llevaría a más de 21
- Entonces el As pasa a valer 1 automáticamente
- Y veo el nuevo total ajustado

**Escenario: Pedir carta fuera de mi turno**
- Dado que es el turno de otro jugador
- Entonces no veo la opción de "Pedir carta" disponible

### Subtareas

- [ ] **domain** — Implementar en `Hand` el ajuste automático del As (11 → 1)
- [ ] **domain** — Implementar en `Hand` detección de Bust (total > 21)
- [ ] **application** — Implementar caso de uso `HitUseCase`
- [ ] **application** — Al hacer Bust, marcar al jugador como `bust` y pasar el turno
- [ ] **presentation** — Mostrar botón "Pedir carta" solo al jugador en turno
- [ ] **presentation** — Mostrar mensaje de Bust al jugador afectado

---

## HU-07: Plantarse (Stand)

**Como** jugador
**Quiero** plantarme con mi mano actual
**Para** pasar el turno al siguiente jugador o al dealer

### Criterios de aceptación

**Escenario: Plantarse y pasar el turno**
- Dado que es mi turno
- Y hay otro jugador después de mí
- Cuando elijo "Plantarme"
- Entonces mi mano queda fija
- Y el turno pasa al siguiente jugador

**Escenario: Último jugador se planta**
- Dado que soy el último jugador activo en la ronda
- Cuando elijo "Plantarme"
- Entonces la carta oculta del dealer se revela
- Y el dealer roba cartas automáticamente hasta llegar a 17 o más

**Escenario: El dealer se pasa de 21**
- Dado que todos los jugadores se han plantado
- Cuando el dealer supera 21
- Entonces todos los jugadores que no hicieron Bust ganan su apuesta

### Subtareas

- [ ] **domain** — Agregar en `Game` lógica para determinar el siguiente jugador activo
- [ ] **application** — Implementar caso de uso `StandUseCase`
- [ ] **application** — Al plantarse el último jugador, ejecutar el turno del dealer automáticamente
- [ ] **application** — Implementar lógica del dealer: robar cartas hasta llegar a 17 o más
- [ ] **presentation** — Mostrar botón "Plantarme" solo al jugador en turno
- [ ] **presentation** — Revelar la carta oculta del dealer al comenzar su turno

---

## HU-08: Determinar resultado de la ronda

**Como** jugador
**Quiero** saber si gané, perdí o empaté al terminar la ronda
**Para** conocer el impacto en mi balance

### Criterios de aceptación

**Escenario: Jugador gana al dealer**
- Dado que me planté con 19
- Y el dealer terminó con 17
- Entonces veo el mensaje "¡Ganaste!"
- Y mi balance aumenta en el valor de mi apuesta

**Escenario: Dealer gana al jugador**
- Dado que me planté con 17
- Y el dealer terminó con 20
- Entonces veo el mensaje "Perdiste"
- Y mi balance no se modifica (ya se descontó al apostar)

**Escenario: Empate (Push)**
- Dado que me planté con 18
- Y el dealer terminó con 18
- Entonces veo el mensaje "Empate"
- Y mi apuesta me es devuelta

**Escenario: Ver resultados de todos los jugadores**
- Dado que la ronda terminó
- Entonces veo el resultado individual de cada jugador en la mesa
- Y veo el balance actualizado de cada uno

### Subtareas

- [ ] **domain** — Implementar lógica de comparación de manos en la entidad `Game`
- [ ] **domain** — Calcular pago según resultado: 1x (win), 1.5x (blackjack), devolver (push), 0 (lose)
- [ ] **application** — Implementar caso de uso `ResolveRoundUseCase`
- [ ] **application** — Actualizar el balance de cada jugador según su resultado
- [ ] **presentation** — Mostrar resultado individual por jugador al terminar la ronda
- [ ] **presentation** — Mostrar balances actualizados en la mesa

---

## HU-09: Jugar otra ronda

**Como** jugador
**Quiero** poder jugar otra ronda al terminar la actual
**Para** seguir jugando en la misma mesa

### Criterios de aceptación

**Escenario: Iniciar nueva ronda**
- Dado que la ronda ha terminado y todos los jugadores ven el resultado
- Cuando el anfitrión elige "Nueva ronda"
- Entonces la mesa se limpia
- Y todos los jugadores entran en fase de apuesta nuevamente

**Escenario: Un jugador se queda sin fichas**
- Dado que mi balance es 0 al terminar la ronda
- Entonces veo un mensaje de "Sin fichas"
- Y se me ofrece reiniciar mi balance para seguir jugando
- Y los demás jugadores pueden continuar sin mí

**Escenario: Todos los jugadores sin fichas**
- Dado que todos los jugadores tienen balance 0
- Entonces la partida termina
- Y se muestra una pantalla de fin de juego con los resultados finales

### Subtareas

- [ ] **domain** — Agregar método `reset` a `Game` para limpiar manos y mazo
- [ ] **application** — Implementar caso de uso `NewRoundUseCase`
- [ ] **application** — Verificar si algún jugador quedó sin fichas antes de iniciar nueva ronda
- [ ] **presentation** — Mostrar botón "Nueva ronda" solo al anfitrión tras terminar la ronda
- [ ] **presentation** — Mostrar mensaje "Sin fichas" al jugador con balance 0
- [ ] **presentation** — Mostrar pantalla de fin de juego si todos los jugadores tienen balance 0
