---
title: "Exercices type brevet - Triangles semblables"
layout: "brevet"
conseil_theoreme: true
level: "3e"
chapter: "chapitre-04-triangles-semblables"
has_brevetcorr: true
corrections_actives: [1, 2]
---
{{< brevet-exo num="1" source="D'après DNB Novembre 2023 Amérique du Sud" >}}
---INTRO---
On considère la figure ci-dessous dans laquelle :
<ul style="margin:0.5rem 0 0.5rem 1.2rem;"><li>les points F, G et H sont alignés ;</li><li>(LH) est perpendiculaire à (FH) ;</li><li>EF = 18 cm ; FG = 24 cm ; EG = 30 cm ; GH = 38,4 cm ;</li><li>$\widehat{\text{EGF}}$ = $\widehat{\text{LGH}}$.</li></ul>
<img src="/mabemat/figures/3e/chapitre-04/1-1.svg" alt="Figure des triangles EFG et LHG" style="display:block; margin:1rem auto; max-height:240px; max-width:100%;">
<em>La figure n'est pas en vraie grandeur.</em>
---Q---
Montrer que le triangle EFG est rectangle en F.
---CORR---
D'une part : $\text{EG}^2 = 30^2 = 900$.<br><br>
D'autre part : $\text{EF}^2 + \text{FG}^2 = 18^2 + 24^2 = 324 + 576 = 900$.<br><br>
On a donc $\text{EG}^2 = \text{EF}^2 + \text{FG}^2$ : d'après la réciproque du théorème de Pythagore, le triangle EFG est rectangle en F.
---Q---
Montrer que les triangles EGF et LGH sont semblables.
---CORR---
Les triangles EGF et LGH ont deux de leurs angles de même mesure, donc les troisièmes aussi : ils sont donc semblables.
---Q---
Parmi les propositions suivantes, quel est le coefficient d'agrandissement qui permet de passer du triangle EFG au triangle LHG ? Expliquer.
<table style="margin:0.8rem auto; text-align:center;"><tr><td>0,625</td><td>1,28</td><td>1,6</td><td>2,6</td></tr></table>
---CORR---
[GH] et [FG] sont les côtés adjacents aux angles $\widehat{\text{EGF}}$ et $\widehat{\text{LGH}}$ de même mesure.<br><br>
Comme GH $>$ FG, le coefficient d'agrandissement est égal à $\dfrac{\text{GH}}{\text{FG}} = \dfrac{38{,}4}{24} = 1{,}6$.
---Q---
Quel est le périmètre du triangle LGH ?
---CORR---
Le périmètre de EGF est égal à :<br><br>
EF + FG + GE $= 18 + 24 + 30 = 72$ (cm).<br><br>
D'après la question précédente, le périmètre de LGH est égal à celui de EFG multiplié par 1,6, soit :<br><br>
$72 \times 1{,}6 = 115{,}2$ (cm).
{{< /brevet-exo >}}

{{< brevet-exo num="2" source="D'après DNB Juin 2018 Métropole" >}}
---INTRO---
La figure ci-dessous n'est pas représentée en vraie grandeur.<br><br>
Les points C, B et E sont alignés.<br>
Le triangle BDC est rectangle en B.
<img src="/mabemat/figures/3e/chapitre-04/2-1.svg" alt="Figure des triangles CBD et BFE" style="display:block; margin:1rem auto; max-height:260px; max-width:100%;">
---Q---
Montrer que la longueur BD est égale à 4 cm.
---CORR---
Le triangle BDC est rectangle en B. D'après le théorème de Pythagore :
$$\begin{aligned}
\text{CD}^2 &= \text{CB}^2 + \text{BD}^2 \\
8{,}5^2 &= 7{,}5^2 + \text{BD}^2 \\
72{,}25 &= 56{,}25 + \text{BD}^2 \\
\text{BD}^2 &= 72{,}25 - 56{,}25 \\
\text{BD}^2 &= 16
\end{aligned}$$
Donc $\text{BD} = \sqrt{16} = 4$.<br><br>
La longueur BD est bien égale à 4 cm.
---Q---
Montrer que les triangles CBD et BFE sont semblables.
---CORR---
Deux triangles semblables ont les mesures de leurs côtés proportionnelles.<br><br>
Or $\dfrac{6}{7{,}5} = 0{,}8$, $\quad\dfrac{3{,}2}{4} = 0{,}8\quad$ et $\quad\dfrac{6{,}8}{8{,}5} = 0{,}8$.<br><br>
Par conséquent les triangles CBD et BFE sont semblables.
---Q---
Sophie affirme que l'angle $\widehat{\text{BFE}}$ est un angle droit. A-t-elle raison ?
---CORR---
Vérifions que le triangle BFE est rectangle :<br><br>
• D'une part : $\text{BE}^2 = 6{,}8^2 = 46{,}24$.<br><br>
D'autre part : $\text{BF}^2 + \text{FE}^2 = 6^2 + 3{,}2^2 = 36 + 10{,}24 = 46{,}24$.<br><br>
On a donc $\text{BE}^2 = \text{BF}^2 + \text{FE}^2$ : d'après la réciproque du théorème de Pythagore, le triangle BFE est rectangle en F.<br><br>
• Plus rapide : les triangles CBD et BFE étant semblables, on a $\widehat{\text{CBD}} = \widehat{\text{BFE}} = 90^\circ$ puisque le triangle CBD est rectangle en B.
{{< /brevet-exo >}}
