# CleanBlackjack

Proyecto de práctica de Blackjack construido con **Angular 21** siguiendo los principios de **Arquitectura Limpia** (Clean Architecture).

---

## Arquitectura

El proyecto se organiza en 4 capas concéntricas. La regla fundamental es que **las dependencias siempre apuntan hacia adentro**: las capas externas conocen a las internas, pero nunca al revés.

```
presentation → application → domain
infrastructure → domain
```

```
src/app/
├── domain/           <- Núcleo. Sin dependencias externas.
├── application/      <- Casos de uso. Solo importa de domain/.
├── infrastructure/   <- Adaptadores externos. Implementa interfaces de domain/.
└── presentation/     <- Angular: componentes, páginas, servicios de UI.
```

---

### domain/

El corazón del juego. Contiene las reglas de negocio puras. **No importa nada de Angular ni de ninguna librería externa** — solo TypeScript.

**Qué almacena:**

```
domain/
├── entities/
│   ├── card.ts           # Carta: palo, rango y valor numérico
│   ├── deck.ts           # Mazo: colección de cartas con lógica de barajado
│   ├── hand.ts           # Mano: cartas del jugador o dealer, cálculo de puntos
│   └── game.ts           # Estado global del juego: turno, apuesta, resultado
├── value-objects/
│   ├── card-suit.ts      # Enum de palos: HEARTS, DIAMONDS, CLUBS, SPADES
│   ├── card-rank.ts      # Enum de rangos: ACE, 2-10, JACK, QUEEN, KING
│   └── game-result.ts    # Enum de resultados: WIN, LOSE, PUSH, BLACKJACK, BUST
└── repositories/
    └── game-repository.ts  # Interfaz (puerto) que define cómo persistir una partida
```

**Reglas de negocio aquí:** calcular el valor de la mano (As = 1 u 11), detectar blackjack, bust, si el dealer debe seguir pidiendo cartas (< 17), etc.

---

### application/

Orquesta el dominio para ejecutar acciones concretas del juego. **No sabe que existe Angular**, no tiene decoradores ni servicios del framework. Solo importa de `domain/`.

**Qué almacena:**

```
application/
└── use-cases/
    ├── start-game.use-case.ts      # Crea el mazo, baraja y reparte cartas iniciales
    ├── hit.use-case.ts             # El jugador pide una carta
    ├── stand.use-case.ts           # El jugador se planta; ejecuta el turno del dealer
    └── place-bet.use-case.ts       # Registra la apuesta antes de iniciar la ronda
```

Cada caso de uso recibe el estado actual del juego, aplica la lógica correspondiente usando las entidades del dominio, y devuelve el nuevo estado.

---

### infrastructure/

Implementa las interfaces definidas en `domain/repositories/`. Es el único lugar donde se habla con el mundo exterior (localStorage, APIs, bases de datos, etc.).

**Qué almacena:**

```
infrastructure/
└── persistence/
    ├── local-storage-game.repository.ts  # Persiste la partida en localStorage
    └── in-memory-game.repository.ts      # Implementación en memoria (útil para tests)
```

---

### presentation/

Todo lo relacionado con Angular y la UI. Es la única capa que conoce el framework. Se comunica con `application/` a través de un servicio facade, y con `infrastructure/` a través de la inyección de dependencias configurada en `app.config.ts`.

**Qué almacena:**

```
presentation/
├── pages/
│   ├── game/                        # Página principal del juego
│   └── home/                        # Pantalla de inicio
├── components/
│   ├── card/                        # Renderiza una carta visualmente
│   ├── hand/                        # Muestra una mano de cartas
│   └── bet-panel/                   # Panel para colocar la apuesta
└── services/
    └── game-facade.service.ts       # Conecta la UI con los casos de uso;
                                     # expone el estado del juego como Signals
```

---

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
