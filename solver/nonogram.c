/*
 * Solveur de nonogrammes, compilé en WebAssembly pour le site.
 *
 * Chaque ligne tient dans un entier : le bit i représente la case i.
 * `full` contient les cases noircies avec certitude, `empty` les cases vides.
 *
 * Même algorithme dans Nonogram.java et nonogram.py.
 * Compilation : npm run build:solver
 */
#include <stdint.h>

#define MAX 20                    /* taille maximale d'un côté             */
#define CLUES 10                  /* nombre maximal de blocs par ligne     */
#define EXPORT(name) __attribute__((export_name(name)))

typedef uint32_t Bits;
typedef struct { Bits full[MAX], empty[MAX]; } Grid;

static int height, width;
static uint8_t clues[2 * MAX][CLUES + 1];    /* lignes, puis colonnes ; 0 = fin */
static uint8_t solutions[2][MAX * MAX];
static uint16_t steps[MAX * MAX];            /* ordre des déductions : case * 2 + noire */
static int step_count, solution_count;

/* --- Une ligne ---------------------------------------------------------- */

static const uint8_t *blocks;
static int length;
static Bits full, empty, can_fill, can_empty;
static int8_t memo[CLUES + 1][MAX + 1];

/* @extrait */
/* Peut-on placer les blocs k, k+1, ... à partir de la case p ?
   Au passage, on note ce que chaque case peut devenir. */
static int place(int k, int p) {
    if (memo[k][p] >= 0) return memo[k][p];
    Bits rest = ((1u << length) - 1) & ~((1u << p) - 1);
    int size = blocks[k], ok = 0;

    if (size == 0) {                              /* plus aucun bloc */
        ok = !(full & rest);
        if (ok) can_empty |= rest;
        return memo[k][p] = ok;
    }
    if (p < length && !(full >> p & 1) && place(k, p + 1)) {
        can_empty |= 1u << p;                     /* laisser p vide */
        ok = 1;
    }
    int end = p + size;
    Bits block = ((1u << size) - 1) << p;
    if (end <= length && !(empty & block) && !(full >> end & 1)
        && place(k + 1, end < length ? end + 1 : length)) {
        can_fill |= block;                        /* poser le bloc en p */
        if (end < length) can_empty |= 1u << end;
        ok = 1;
    }
    return memo[k][p] = ok;
}
/* @fin */

/* Complète une ligne ou une colonne ; renvoie 0 si elle est impossible. */
static int deduce(const uint8_t *line, int n, Bits *f, Bits *e) {
    blocks = line; length = n; full = *f; empty = *e;
    can_fill = can_empty = 0;
    for (int k = 0; k <= CLUES; k++)
        for (int p = 0; p <= MAX; p++) memo[k][p] = -1;
    if (!place(0, 0)) return 0;
    *f |= can_fill & ~can_empty;
    *e |= can_empty & ~can_fill;
    return 1;
}

/* --- La grille ---------------------------------------------------------- */

static void set_cell(Grid *g, int r, int c, int black, int record) {
    Bits *row = black ? &g->full[r] : &g->empty[r];
    if (*row >> c & 1) return;
    *row |= 1u << c;
    if (record) steps[step_count++] = (uint16_t)((r * width + c) * 2 + black);
}

/* Répète les déductions jusqu'à ce que plus rien ne change. */
static int propagate(Grid *g, int record) {
    for (int changed = 1; changed;) {
        changed = 0;
        for (int r = 0; r < height; r++) {
            Bits f = g->full[r], e = g->empty[r];
            if (!deduce(clues[r], width, &f, &e)) return 0;
            if (f == g->full[r] && e == g->empty[r]) continue;
            changed = 1;
            for (int c = 0; c < width; c++) {
                if (f >> c & 1) set_cell(g, r, c, 1, record);
                if (e >> c & 1) set_cell(g, r, c, 0, record);
            }
        }
        for (int c = 0; c < width; c++) {
            Bits f = 0, e = 0;
            for (int r = 0; r < height; r++) {
                f |= (g->full[r] >> c & 1) << r;
                e |= (g->empty[r] >> c & 1) << r;
            }
            Bits f0 = f, e0 = e;
            if (!deduce(clues[height + c], height, &f, &e)) return 0;
            if (f == f0 && e == e0) continue;
            changed = 1;
            for (int r = 0; r < height; r++) {
                if (f >> r & 1) set_cell(g, r, c, 1, record);
                if (e >> r & 1) set_cell(g, r, c, 0, record);
            }
        }
    }
    return 1;
}

/* Déduit, puis essaie les deux valeurs d'une case restée inconnue.
   On s'arrête à deux solutions : la grille est alors ambiguë. */
static void search(Grid g, int depth) {
    if (!propagate(&g, depth == 0)) return;
    for (int r = 0; r < height; r++)
        for (int c = 0; c < width; c++) {
            if ((g.full[r] | g.empty[r]) >> c & 1) continue;
            Grid guess = g;
            guess.full[r] |= 1u << c;
            search(guess, depth + 1);
            if (solution_count == 2) return;
            g.empty[r] |= 1u << c;
            search(g, depth + 1);
            return;
        }
    for (int i = 0; i < height * width; i++)
        solutions[solution_count][i] = g.full[i / width] >> (i % width) & 1;
    solution_count++;
}

/* --- Interface avec le navigateur --------------------------------------- */

EXPORT("clues")      uint8_t  *get_clues(void)     { return &clues[0][0]; }
EXPORT("solutions")  uint8_t  *get_solutions(void) { return &solutions[0][0]; }
EXPORT("steps")      uint16_t *get_steps(void)     { return steps; }
EXPORT("step_count") int       get_step_count(void){ return step_count; }

/* Renvoie 0 (impossible), 1 (solution unique) ou 2 (plusieurs solutions). */
EXPORT("solve") int solve(int h, int w) {
    static const Grid blank;
    height = h; width = w;
    step_count = solution_count = 0;
    search(blank, 0);
    return solution_count;
}
