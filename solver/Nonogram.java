import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Scanner;

/**
 * Solveur de nonogrammes. Même algorithme que nonogram.c et nonogram.py.
 * Lit sur l'entrée standard : hauteur, largeur, puis un indice de ligne par ligne
 * de texte. Affiche le nombre de solutions (2 au maximum) et la première trouvée.
 */
public final class Nonogram {

    /** Une ligne : le bit i représente la case i. */
    record Line(int full, int empty) {}

    /** Calcule tout ce que l'on peut déduire d'une ligne et de ses indices. */
    static final class LineSolver {
        private final int[] blocks;
        private final int length, full, empty;
        private final Boolean[][] memo;
        private int canFill, canEmpty;

        LineSolver(int[] blocks, int length, Line line) {
            this.blocks = blocks;
            this.length = length;
            this.full = line.full();
            this.empty = line.empty();
            this.memo = new Boolean[blocks.length + 1][length + 1];
        }

        /** Renvoie la ligne complétée, ou null si elle est impossible. */
        Line deduce() {
            if (!place(0, 0)) return null;
            return new Line(full | (canFill & ~canEmpty), empty | (canEmpty & ~canFill));
        }

        // @extrait
        /** Peut-on placer les blocs k, k+1, ... à partir de la case p ?
         *  Au passage, on note ce que chaque case peut devenir. */
        private boolean place(int k, int p) {
            if (memo[k][p] != null) return memo[k][p];
            boolean ok = false;

            if (k == blocks.length) {                     // plus aucun bloc
                int rest = mask(p, length);
                ok = (full & rest) == 0;
                if (ok) canEmpty |= rest;
                return memo[k][p] = ok;
            }
            if (p < length && !isFull(p) && place(k, p + 1)) {
                canEmpty |= 1 << p;                       // laisser p vide
                ok = true;
            }
            int end = p + blocks[k];
            int block = mask(p, end);
            if (end <= length && (empty & block) == 0 && !isFull(end)
                    && place(k + 1, Math.min(end + 1, length))) {
                canFill |= block;                         // poser le bloc en p
                if (end < length) canEmpty |= 1 << end;
                ok = true;
            }
            return memo[k][p] = ok;
        }
        // @fin

        private boolean isFull(int p) { return (full >> p & 1) == 1; }

        private static int mask(int from, int to) { return (1 << to) - (1 << from); }
    }

    private final int[][] rowClues, columnClues;
    private final List<int[]> solutions = new ArrayList<>();

    Nonogram(int[][] rowClues, int[][] columnClues) {
        this.rowClues = rowClues;
        this.columnClues = columnClues;
    }

    List<int[]> solve() {
        search(new int[rowClues.length], new int[rowClues.length]);
        return solutions;
    }

    /** Répète les déductions jusqu'à ce que plus rien ne change. */
    private boolean propagate(int[] full, int[] empty) {
        int height = rowClues.length, width = columnClues.length;
        for (boolean changed = true; changed; ) {
            changed = false;
            for (int r = 0; r < height; r++) {
                Line before = new Line(full[r], empty[r]);
                Line after = new LineSolver(rowClues[r], width, before).deduce();
                if (after == null) return false;
                if (after.equals(before)) continue;
                changed = true;
                full[r] = after.full();
                empty[r] = after.empty();
            }
            for (int c = 0; c < width; c++) {
                Line before = new Line(column(full, c), column(empty, c));
                Line after = new LineSolver(columnClues[c], height, before).deduce();
                if (after == null) return false;
                if (after.equals(before)) continue;
                changed = true;
                for (int r = 0; r < height; r++) {
                    full[r] |= (after.full() >> r & 1) << c;
                    empty[r] |= (after.empty() >> r & 1) << c;
                }
            }
        }
        return true;
    }

    /** Déduit, puis essaie les deux valeurs d'une case restée inconnue. */
    private void search(int[] full, int[] empty) {
        if (!propagate(full, empty)) return;
        for (int r = 0; r < full.length; r++)
            for (int c = 0; c < columnClues.length; c++) {
                if (((full[r] | empty[r]) >> c & 1) == 1) continue;
                int[] guess = full.clone();
                guess[r] |= 1 << c;
                search(guess, empty.clone());
                if (solutions.size() == 2) return;
                empty[r] |= 1 << c;
                search(full, empty);
                return;
            }
        solutions.add(full);
    }

    private static int column(int[] rows, int c) {
        int bits = 0;
        for (int r = 0; r < rows.length; r++) bits |= (rows[r] >> c & 1) << r;
        return bits;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String[] size = in.nextLine().trim().split(" ");
        int[][] rows = readClues(in, Integer.parseInt(size[0]));
        int[][] columns = readClues(in, Integer.parseInt(size[1]));
        List<int[]> found = new Nonogram(rows, columns).solve();
        System.out.println(found.size());
        if (found.isEmpty()) return;
        for (int row : found.get(0)) {
            StringBuilder text = new StringBuilder();
            for (int c = 0; c < columns.length; c++) text.append((row >> c & 1) == 1 ? '#' : '.');
            System.out.println(text);
        }
    }

    private static int[][] readClues(Scanner in, int count) {
        int[][] clues = new int[count][];
        for (int i = 0; i < count; i++)
            clues[i] = Arrays.stream(in.nextLine().trim().split("\\s+"))
                    .filter(s -> !s.isEmpty()).mapToInt(Integer::parseInt).toArray();
        return clues;
    }
}
