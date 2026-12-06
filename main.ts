import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Nasi Goreng Kampung
Wangi terasi bakar menyeruak dari wajan panas; butir nasinya kering, gurih pedas manis, dan selalu bikin nambah.
Bahan (4 porsi):
600 g nasi putih dingin
6 butir bawang merah
3 siung bawang putih
2 butir kemiri, sangrai
3 buah cabai rawit merah
1 sdt terasi bakar
2 sdm kecap manis
1 sdm sambal ulek
1 butir telur
3 sdm minyak goreng
1/2 sdt garam
2 batang daun bawang, iris
Cara:
1. Haluskan bawang merah, bawang putih, kemiri, cabai, dan terasi jadi pasta.
2. Tumis pasta di minyak panas api sedang 2 menit sampai harum.
3. Masukkan nasi, api besar, aduk cepat 3 menit sampai butir terpisah dan berasap.
4. Tuang kecap manis dan sambal, taburi garam, aduk 2 menit sampai kering.
5. Geser nasi ke pinggir, orak-arik telur 1 menit, lalu campur rata.
6. Angkat, taburi daun bawang. Sajikan panas dengan timun dan kerupuk.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
