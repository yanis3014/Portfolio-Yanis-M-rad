"""Solveur de nonogrammes. Même algorithme que nonogram.c et Nonogram.java.

Lit sur l'entrée standard : hauteur, largeur, puis un indice par ligne de texte.
Affiche le nombre de solutions (2 au maximum) et la première trouvée.
"""

import sys
from functools import cache


def deduce(blocks, length, full, empty):
    """Complète une ligne ; renvoie None si elle est impossible."""
    can_fill = can_empty = 0

    # @extrait
    @cache
    def place(k, p):
        """Peut-on placer les blocs k, k+1, ... à partir de la case p ?
        Au passage, on note ce que chaque case peut devenir."""
        nonlocal can_fill, can_empty
        ok = False

        if k == len(blocks):  # plus aucun bloc
            rest = mask(p, length)
            ok = not full & rest
            if ok:
                can_empty |= rest
            return ok

        if p < length and not full >> p & 1 and place(k, p + 1):
            can_empty |= 1 << p  # laisser p vide
            ok = True

        end = p + blocks[k]
        block = mask(p, end)
        if (end <= length and not empty & block and not full >> end & 1
                and place(k + 1, min(end + 1, length))):
            can_fill |= block  # poser le bloc en p
            if end < length:
                can_empty |= 1 << end
            ok = True
        return ok
    # @fin

    if not place(0, 0):
        return None
    return full | can_fill & ~can_empty, empty | can_empty & ~can_fill


def mask(start, end):
    return (1 << end) - (1 << start)


def column(rows, c):
    return sum((row >> c & 1) << r for r, row in enumerate(rows))


def propagate(row_clues, column_clues, full, empty):
    """Répète les déductions jusqu'à ce que plus rien ne change."""
    changed = True
    while changed:
        changed = False
        for r, clue in enumerate(row_clues):
            line = deduce(clue, len(column_clues), full[r], empty[r])
            if line is None:
                return False
            if line != (full[r], empty[r]):
                full[r], empty[r] = line
                changed = True
        for c, clue in enumerate(column_clues):
            before = column(full, c), column(empty, c)
            line = deduce(clue, len(row_clues), *before)
            if line is None:
                return False
            if line != before:
                changed = True
                for r in range(len(row_clues)):
                    full[r] |= (line[0] >> r & 1) << c
                    empty[r] |= (line[1] >> r & 1) << c
    return True


def search(row_clues, column_clues, full, empty):
    """Déduit, puis essaie les deux valeurs d'une case restée inconnue."""
    if not propagate(row_clues, column_clues, full, empty):
        return
    for r in range(len(row_clues)):
        for c in range(len(column_clues)):
            if (full[r] | empty[r]) >> c & 1:
                continue
            guess = full.copy()
            guess[r] |= 1 << c
            yield from search(row_clues, column_clues, guess, empty.copy())
            empty[r] |= 1 << c
            yield from search(row_clues, column_clues, full, empty)
            return
    yield full


def solve(row_clues, column_clues, limit=2):
    height = len(row_clues)
    found = []
    for solution in search(row_clues, column_clues, [0] * height, [0] * height):
        found.append(solution)
        if len(found) == limit:
            break
    return found


if __name__ == "__main__":
    lines = sys.stdin.read().split("\n")
    height, width = map(int, lines[0].split())
    clues = [tuple(map(int, line.split())) for line in lines[1:height + width + 1]]
    solutions = solve(clues[:height], clues[height:])
    print(len(solutions))
    for row in solutions[0] if solutions else ():
        print("".join("#" if row >> c & 1 else "." for c in range(width)))
